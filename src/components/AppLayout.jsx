import React, { useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Bell,
  Brain,
  Calendar,
  Compass,
  FolderOpen,
  LayoutDashboard,
  Menu,
  Plus,
  Search,
  Settings,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import Logo from './Logo';
import ModalDialog from './ModalDialog';
import CosmicStarfield from './CosmicStarfield';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/app/workspace', label: 'AI Workspace', icon: Sparkles },
  { to: '/app/discover', label: 'Discover Ideas', icon: Compass },
  { to: '/app/calendar', label: 'Content Calendar', icon: Calendar },
  { to: '/app/library', label: 'My Library', icon: FolderOpen },
  { to: '/app/memory', label: 'Creator Memory', icon: Brain },
  { to: '/app/settings', label: 'Settings', icon: Settings },
];

export default function AppLayout() {
  const navigate = useNavigate();
  const {
    userProfile,
    libraryItems,
    discoverIdeas,
    notifications,
    markAllNotificationsRead,
    setWorkspaceSeed,
  } = useApp();

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [newProjectOpen, setNewProjectOpen] = useState(false);
  const [newProjectPrompt, setNewProjectPrompt] = useState('');

  const unreadCount = notifications.filter((n) => !n.read).length;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const libs = libraryItems
      .filter((i) => i.title.toLowerCase().includes(q) || i.type.toLowerCase().includes(q))
      .slice(0, 3)
      .map((i) => ({ id: i.id, title: i.title, badge: i.type, route: '/app/library' }));
    const ideas = discoverIdeas
      .filter((i) => i.title.toLowerCase().includes(q) || i.category.toLowerCase().includes(q))
      .slice(0, 3)
      .map((i) => ({ id: i.id, title: i.title, badge: i.category, prompt: i.prompt, route: '/app/discover' }));
    return [...libs, ...ideas];
  }, [searchQuery, libraryItems, discoverIdeas]);

  const handleCreateProject = (e) => {
    e.preventDefault();
    const prompt = newProjectPrompt.trim() || 'Help me brainstorm and plan a new multi-platform content series.';
    setWorkspaceSeed({ prompt, autoRun: true, ts: Date.now() });
    setNewProjectPrompt('');
    setNewProjectOpen(false);
    navigate('/app/workspace');
  };

  const renderNavLinks = (onNavigate) => (
    <ul className="space-y-1.5" role="list">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'border border-[#7657FF]/45 bg-gradient-to-r from-[#7657FF]/28 via-[#3D2C8D]/40 to-[#54D6FF]/12 text-[#F7F5FF] shadow-[0_0_22px_rgba(118,87,255,0.28)]'
                    : 'border border-transparent text-[#B8A7FF]/80 hover:bg-[#191642]/80 hover:text-[#F7F5FF]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-[#54D6FF]' : 'text-[#B8A7FF]/70 group-hover:text-[#F7F5FF]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="relative flex min-h-screen bg-[#11102B] text-[#F7F5FF]">
      {/* Live Cosmic Starfield shared across all authenticated routes */}
      <CosmicStarfield />

      <a
        href="#app-main"
        className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#7657FF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to workspace content
      </a>

      {/* Desktop Sidebar */}
      <aside
        aria-label="Sidebar"
        className="relative z-20 hidden w-64 shrink-0 flex-col border-r border-[#B8A7FF]/14 bg-[#0D0C24]/88 px-4 py-5 lg:sticky lg:top-0 lg:flex lg:h-screen"
      >
        <div className="px-2 pb-6">
          <Link to="/" aria-label="Return to CreateAI landing page">
            <Logo size="md" showTagline />
          </Link>
        </div>

        <nav aria-label="Main application" className="flex-1 overflow-y-auto">
          {renderNavLinks()}
        </nav>

        <div className="mt-4 rounded-2xl border border-[#7657FF]/30 bg-gradient-to-br from-[#3D2C8D]/55 to-[#16133B]/90 p-4">
          <p className="text-xs font-semibold text-[#F7F5FF]">Creator Memory Active</p>
          <p className="mt-1 text-xs text-[#B8A7FF]/80">
            Tone, audience & Campus Chaos characters stay synced across projects.
          </p>
          <Link
            to="/app/memory"
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#54D6FF] hover:underline"
          >
            Inspect memory →
          </Link>
        </div>
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileNavOpen(false)}
            className="fixed inset-0 bg-black/70"
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col border-r border-[#B8A7FF]/20 bg-[#0D0C24] px-4 py-5 shadow-2xl">
            <div className="flex items-center justify-between pb-6">
              <Link to="/" onClick={() => setMobileNavOpen(false)}>
                <Logo size="sm" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close menu"
                className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg border border-[#B8A7FF]/20 bg-[#18153D] text-[#B8A7FF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile application" className="flex-1 overflow-y-auto">
              {renderNavLinks(() => setMobileNavOpen(false))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <header className="glass-surface sticky top-0 z-30 border-x-0 border-t-0">
          <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileNavOpen}
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-[#B8A7FF]/20 bg-[#18153D] text-[#F7F5FF] lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative w-full max-w-md">
                <label htmlFor="global-app-search" className="visually-hidden">
                  Search projects and ideas
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#B8A7FF]/70"
                  aria-hidden="true"
                />
                <input
                  id="global-app-search"
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search library, ideas, scripts..."
                  className="w-full rounded-xl border border-[#B8A7FF]/20 bg-[#141236]/90 py-2 pr-3 pl-10 text-sm text-[#F7F5FF] placeholder:text-[#B8A7FF]/55 focus:border-[#7657FF]"
                />

                {searchFocused && searchQuery.trim().length > 0 && (
                  <div className="absolute top-full right-0 left-0 z-40 mt-2 rounded-xl border border-[#B8A7FF]/25 bg-[#18153D] p-2 shadow-2xl">
                    {searchResults.length === 0 ? (
                      <p className="px-3 py-2 text-xs text-[#B8A7FF]/75">No matching projects or ideas.</p>
                    ) : (
                      <ul className="space-y-1">
                        {searchResults.map((res) => (
                          <li key={res.id}>
                            <button
                              type="button"
                              onMouseDown={() => {
                                setSearchQuery('');
                                navigate(res.route);
                              }}
                              className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs hover:bg-[#231E56]"
                            >
                              <span className="truncate font-medium text-[#F7F5FF]">{res.title}</span>
                              <span className="shrink-0 rounded-md bg-[#7657FF]/25 px-2 py-0.5 text-[0.68rem] text-[#54D6FF]">
                                {res.badge}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              {/* Notifications */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen((prev) => !prev);
                    setProfileOpen(false);
                  }}
                  aria-label={`Notifications (${unreadCount} unread)`}
                  aria-expanded={notifOpen}
                  className="relative inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-[#B8A7FF]/20 bg-[#18153D] text-[#B8A7FF] transition-colors hover:border-[#7657FF] hover:text-[#F7F5FF]"
                >
                  <Bell className="h-4 w-4" aria-hidden="true" />
                  {unreadCount > 0 && <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#FF8A5B]" />}
                </button>

                {notifOpen && (
                  <div className="absolute top-full right-0 z-40 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-[#B8A7FF]/25 bg-[#18153D] p-4 shadow-2xl">
                    <div className="flex items-center justify-between border-b border-[#B8A7FF]/15 pb-2.5">
                      <span className="text-sm font-semibold text-[#F7F5FF]">Notifications</span>
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        className="text-xs font-medium text-[#54D6FF] hover:underline"
                      >
                        Mark all read
                      </button>
                    </div>
                    <ul className="mt-2.5 space-y-2.5">
                      {notifications.map((n) => (
                        <li
                          key={n.id}
                          className={`rounded-xl border p-2.5 text-xs ${
                            n.read
                              ? 'border-transparent bg-[#11102B]/60 text-[#B8A7FF]/75'
                              : 'border-[#7657FF]/35 bg-[#11102B] text-[#F7F5FF]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold">{n.title}</span>
                            <span className="shrink-0 text-[0.68rem] text-[#B8A7FF]/65">{n.time}</span>
                          </div>
                          <p className="mt-1 text-[#B8A7FF]/85">{n.description}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* User Profile Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen((prev) => !prev);
                    setNotifOpen(false);
                  }}
                  aria-label="Account menu"
                  aria-expanded={profileOpen}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#B8A7FF]/20 bg-[#18153D] px-2.5 py-1.5 text-sm transition-colors hover:border-[#7657FF]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#7657FF] to-[#FF5C8A] text-xs font-bold text-white">
                    {userProfile.avatarInitials}
                  </span>
                  <span className="hidden font-medium text-[#F7F5FF] sm:inline">{userProfile.name}</span>
                </button>

                {profileOpen && (
                  <div className="absolute top-full right-0 z-40 mt-2 w-56 rounded-2xl border border-[#B8A7FF]/25 bg-[#18153D] p-2 shadow-2xl">
                    <div className="border-b border-[#B8A7FF]/15 px-3 py-2">
                      <p className="text-sm font-semibold text-[#F7F5FF]">{userProfile.name}</p>
                      <p className="text-xs text-[#B8A7FF]/75">{userProfile.handle}</p>
                    </div>
                    <div className="mt-1 space-y-1">
                      <Link
                        to="/app/memory"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[#B8A7FF] hover:bg-[#231E56] hover:text-[#F7F5FF]"
                      >
                        <Brain className="h-3.5 w-3.5" aria-hidden="true" />
                        Creator Memory
                      </Link>
                      <Link
                        to="/app/settings"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[#B8A7FF] hover:bg-[#231E56] hover:text-[#F7F5FF]"
                      >
                        <User className="h-3.5 w-3.5" aria-hidden="true" />
                        Profile & Settings
                      </Link>
                      <Link
                        to="/"
                        onClick={() => setProfileOpen(false)}
                        className="block rounded-xl px-3 py-2 text-xs font-medium text-[#FF8A5B] hover:bg-[#231E56]"
                      >
                        Back to Landing Page
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* New Project Button */}
              <button
                type="button"
                onClick={() => setNewProjectOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7657FF] via-[#FF5C8A] to-[#FF8A5B] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_6px_22px_rgba(118,87,255,0.38)] transition-transform hover:scale-[1.02] sm:text-sm"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">New Project</span>
              </button>
            </div>
          </div>
        </header>

        <main id="app-main" className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>

      {/* New Project Quick Modal */}
      <ModalDialog
        open={newProjectOpen}
        onClose={() => setNewProjectOpen(false)}
        title="Start a New Creative Project"
        subtitle="Describe what you want to make and CreateAI will adapt the workflow automatically."
      >
        <form onSubmit={handleCreateProject} className="space-y-4">
          <div>
            <label htmlFor="new-project-prompt" className="block text-sm font-medium text-[#F7F5FF]">
              Project Goal or Prompt
            </label>
            <textarea
              id="new-project-prompt"
              rows={3}
              autoFocus
              value={newProjectPrompt}
              onChange={(e) => setNewProjectPrompt(e.target.value)}
              placeholder="e.g. I want to create a comedy video about college life..."
              className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] p-3 text-sm text-[#F7F5FF] placeholder:text-[#B8A7FF]/50 focus:border-[#7657FF]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              'I want to research AI trends for Instagram.',
              'I want to create a comedy video about college life.',
              'Help me plan a YouTube channel about technology.',
              'Write a blog about the future of AI.',
            ].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setNewProjectPrompt(chip)}
                className="rounded-lg border border-[#B8A7FF]/20 bg-[#11102B] px-2.5 py-1.5 text-left text-xs text-[#B8A7FF] hover:border-[#7657FF] hover:text-[#F7F5FF]"
              >
                {chip}
              </button>
            ))}
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setNewProjectOpen(false)}
              className="rounded-xl border border-[#B8A7FF]/20 px-4 py-2 text-sm font-medium text-[#B8A7FF] hover:text-[#F7F5FF]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7657FF] to-[#FF5C8A] px-5 py-2 text-sm font-semibold text-white"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Launch AI Workspace
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
}
