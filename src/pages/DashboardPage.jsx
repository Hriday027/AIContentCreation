import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Calendar,
  Compass,
  FileText,
  Film,
  Image as ImageIcon,
  Layers,
  Search,
  Send,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PERFORMANCE_STATS, WEEKLY_OUTPUT_CHART } from '../data/mockData';

const QUICK_ACTIONS = [
  {
    id: 'research',
    title: 'Research an Idea',
    desc: 'Synthesize trends, angles & sources',
    icon: Search,
    prompt: 'I want to research AI trends for Instagram.',
    gradient: 'from-[#54D6FF] to-[#7657FF]',
  },
  {
    id: 'plan',
    title: 'Plan Content',
    desc: 'Build pillars & weekly schedule',
    icon: Layers,
    prompt: 'Help me plan a YouTube channel about technology.',
    gradient: 'from-[#3D2C8D] to-[#FF8A5B]',
  },
  {
    id: 'write',
    title: 'Write Something',
    desc: 'Draft blogs, scripts & outlines',
    icon: FileText,
    prompt: 'Write a blog about the future of AI.',
    gradient: 'from-[#7657FF] to-[#B8A7FF]',
  },
  {
    id: 'image',
    title: 'Create Images',
    desc: 'Visual concepts & demo frames',
    icon: ImageIcon,
    prompt: 'Create a visual concept for a sunset cyber creator studio thumbnail.',
    gradient: 'from-[#FF8A5B] to-[#54D6FF]',
  },
  {
    id: 'video',
    title: 'Generate Video',
    desc: 'Storyboards, cast & voiceover',
    icon: Film,
    prompt: 'I want to create a comedy video about college life.',
    gradient: 'from-[#FF5C8A] to-[#FF8A5B]',
  },
  {
    id: 'social',
    title: 'Create Social Content',
    desc: 'Hooks, carousels & captions',
    icon: Send,
    prompt: 'Create an Instagram carousel and LinkedIn post about creator workflows.',
    gradient: 'from-[#FF5C8A] to-[#7657FF]',
  },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const {
    userProfile,
    libraryItems,
    discoverIdeas,
    savedIdeaIds,
    toggleSaveIdea,
    calendarItems,
    setWorkspaceSeed,
  } = useApp();

  const [promptInput, setPromptInput] = useState('');

  const launchWorkspace = (text) => {
    const clean = text.trim();
    if (!clean) return;
    setWorkspaceSeed({ prompt: clean, autoRun: true, ts: Date.now() });
    navigate('/app/workspace');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    launchWorkspace(promptInput || 'I want to research AI trends for Instagram.');
  };

  const upcomingCalendar = calendarItems.slice(0, 4);
  const recentProjects = libraryItems.slice(0, 4);
  const trendingIdeas = discoverIdeas.slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Welcome & Hero Prompt Input */}
      <section className="relative overflow-hidden rounded-3xl border border-[#B8A7FF]/22 bg-gradient-to-br from-[#1C184A]/90 via-[#151238]/88 to-[#281A56]/88 p-6 shadow-[0_20px_60px_rgba(7,6,20,0.45)] sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#FF5C8A]/15 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-[#54D6FF]/12 blur-[90px]"
        />

        <div className="relative z-10 max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#B8A7FF]/20 bg-[#11102B]/70 px-3 py-1 text-xs font-medium text-[#B8A7FF]">
            <Sparkles className="h-3.5 w-3.5 text-[#FF8A5B]" aria-hidden="true" />
            Welcome back, {userProfile.name}
          </p>
          <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F7F5FF] sm:text-4xl">
            What do you want to create today?
          </h1>
          <p className="mt-2 text-sm text-[#B8A7FF]/85 sm:text-base">
            Describe any goal—from trend research to a full comedy storyboard—and CreateAI adapts the workspace to fit.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="dashboard-main-prompt" className="visually-hidden">
              What do you want to create today?
            </label>
            <input
              id="dashboard-main-prompt"
              type="text"
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder="e.g. I want to create a comedy video about college life..."
              className="flex-1 rounded-2xl border border-[#B8A7FF]/25 bg-[#11102B]/90 px-4 py-3.5 text-sm text-[#F7F5FF] placeholder:text-[#B8A7FF]/55 focus:border-[#7657FF]"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#7657FF] via-[#FF5C8A] to-[#FF8A5B] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(118,87,255,0.4)] transition-transform hover:scale-[1.01]"
            >
              Create Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </section>

      {/* Quick Action Cards */}
      <section aria-labelledby="quick-actions-heading">
        <div className="mb-4 flex items-center justify-between">
          <h2 id="quick-actions-heading" className="font-display text-lg font-bold text-[#F7F5FF]">
            Quick Creative Modes
          </h2>
          <Link to="/app/workspace" className="text-xs font-semibold text-[#54D6FF] hover:underline">
            Open blank workspace →
          </Link>
        </div>
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                type="button"
                onClick={() => launchWorkspace(action.prompt)}
                className="group gradient-border-card flex items-start gap-4 rounded-2xl p-4 text-left transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${action.gradient} shadow-md`}
                >
                  <Icon className="h-5 w-5 text-white" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-base font-bold text-[#F7F5FF] group-hover:text-[#54D6FF]">
                    {action.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#B8A7FF]/80">{action.desc}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Performance Stats + Weekly Velocity */}
      <section aria-labelledby="stats-heading" className="grid gap-5 lg:grid-cols-12">
        <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
          <h2 id="stats-heading" className="sr-only">
            Content Performance Statistics
          </h2>
          {PERFORMANCE_STATS.map((stat) => (
            <div key={stat.label} className="studio-panel rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#B8A7FF]/80">{stat.label}</span>
                <span className={`h-2.5 w-8 rounded-full bg-gradient-to-r ${stat.accent}`} />
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-[#F7F5FF]">{stat.value}</p>
              <p className="mt-1 text-xs font-medium text-[#54D6FF]">{stat.delta}</p>
            </div>
          ))}
        </div>

        {/* Mock Weekly Creative Output Chart */}
        <div className="studio-panel rounded-2xl p-5 lg:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold text-[#F7F5FF]">Weekly Creative Output</h3>
              <p className="text-xs text-[#B8A7FF]/75">Ideas explored vs. content shipped (Mock analytics)</p>
            </div>
            <TrendingUp className="h-4 w-4 text-[#FF8A5B]" aria-hidden="true" />
          </div>

          <div className="mt-6 flex h-36 items-end justify-between gap-2.5">
            {WEEKLY_OUTPUT_CHART.map((bar) => (
              <div key={bar.day} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-28 w-full items-end justify-center gap-1">
                  <div
                    style={{ height: `${bar.ideas}%` }}
                    title={`${bar.day}: ${bar.ideas}% ideas`}
                    className="w-2.5 rounded-t-md bg-[#7657FF]/45"
                  />
                  <div
                    style={{ height: `${bar.shipped}%` }}
                    title={`${bar.day}: ${bar.shipped}% shipped`}
                    className="w-2.5 rounded-t-md bg-gradient-to-t from-[#FF5C8A] to-[#FF8A5B]"
                  />
                </div>
                <span className="text-[0.68rem] font-medium text-[#B8A7FF]/75">{bar.day}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-4 text-[0.7rem] text-[#B8A7FF]/80">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#7657FF]/65" /> Ideas Explored
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#FF8A5B]" /> Shipped
            </span>
          </div>
        </div>
      </section>

      {/* Recent Projects, Trending Ideas, Calendar Preview */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recent Projects */}
        <section aria-labelledby="recent-projects-heading" className="studio-panel rounded-2xl p-5 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#B8A7FF]/12 pb-3">
            <h2 id="recent-projects-heading" className="font-display text-base font-bold text-[#F7F5FF]">
              Recent Projects
            </h2>
            <Link to="/app/library" className="text-xs font-semibold text-[#B8A7FF] hover:text-[#F7F5FF]">
              View library →
            </Link>
          </div>
          <ul className="mt-3 space-y-2.5">
            {recentProjects.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => launchWorkspace(`Continue working on "${item.title}": ${item.summary}`)}
                  className="flex w-full items-start justify-between gap-3 rounded-xl border border-[#B8A7FF]/12 bg-[#11102B]/80 p-3 text-left transition-colors hover:border-[#7657FF]/55"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#F7F5FF]">{item.title}</p>
                    <p className="mt-0.5 truncate text-xs text-[#B8A7FF]/75">{item.summary}</p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-[#7657FF]/20 px-2 py-0.5 text-[0.68rem] font-medium text-[#B8A7FF]">
                    {item.type}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Trending Ideas */}
        <section aria-labelledby="trending-heading" className="studio-panel rounded-2xl p-5 lg:col-span-4">
          <div className="flex items-center justify-between border-b border-[#B8A7FF]/12 pb-3">
            <h2 id="trending-heading" className="font-display text-base font-bold text-[#F7F5FF]">
              Trending Ideas
            </h2>
            <Link to="/app/discover" className="text-xs font-semibold text-[#54D6FF] hover:underline">
              Discover all →
            </Link>
          </div>
          <ul className="mt-3 space-y-2.5">
            {trendingIdeas.map((idea) => {
              const saved = savedIdeaIds.includes(idea.id);
              return (
                <li key={idea.id} className="rounded-xl border border-[#B8A7FF]/12 bg-[#11102B]/80 p-3">
                  <div className="flex items-center justify-between gap-2 text-[0.68rem]">
                    <span className="font-semibold text-[#FF8A5B]">{idea.category}</span>
                    <span className="text-[#54D6FF]">{idea.trendScore}</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#F7F5FF]">{idea.title}</p>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => launchWorkspace(idea.prompt)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#B8A7FF] hover:text-[#F7F5FF]"
                    >
                      <Compass className="h-3.5 w-3.5 text-[#54D6FF]" aria-hidden="true" />
                      Open in Workspace
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSaveIdea(idea.id)}
                      aria-label={saved ? `Unsave ${idea.title}` : `Save ${idea.title}`}
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[0.7rem] font-medium ${
                        saved ? 'bg-[#7657FF]/30 text-[#F7F5FF]' : 'bg-[#18153D] text-[#B8A7FF]'
                      }`}
                    >
                      <Bookmark className="h-3 w-3" aria-hidden="true" />
                      {saved ? 'Saved' : 'Save'}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Content Calendar Preview */}
        <section aria-labelledby="calendar-preview-heading" className="studio-panel rounded-2xl p-5 lg:col-span-3">
          <div className="flex items-center justify-between border-b border-[#B8A7FF]/12 pb-3">
            <h2 id="calendar-preview-heading" className="font-display text-base font-bold text-[#F7F5FF]">
              Calendar Preview
            </h2>
            <Link to="/app/calendar" className="text-xs font-semibold text-[#B8A7FF] hover:text-[#F7F5FF]">
              Full view →
            </Link>
          </div>
          <ul className="mt-3 space-y-2.5">
            {upcomingCalendar.map((entry) => (
              <li key={entry.id} className="rounded-xl border border-[#B8A7FF]/12 bg-[#11102B]/80 p-3">
                <div className="flex items-center justify-between gap-2 text-[0.68rem]">
                  <span className="inline-flex items-center gap-1 text-[#B8A7FF]">
                    <Calendar className="h-3 w-3 text-[#FF5C8A]" aria-hidden="true" />
                    {entry.date}
                  </span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-semibold ${
                      entry.status === 'Published'
                        ? 'bg-[#54D6FF]/20 text-[#54D6FF]'
                        : entry.status === 'Scheduled'
                          ? 'bg-[#7657FF]/25 text-[#B8A7FF]'
                          : 'bg-[#FF8A5B]/20 text-[#FF8A5B]'
                    }`}
                  >
                    {entry.status}
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-[#F7F5FF]">{entry.title}</p>
                <span className="mt-1 inline-block text-[0.68rem] text-[#B8A7FF]/70">{entry.platform}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
