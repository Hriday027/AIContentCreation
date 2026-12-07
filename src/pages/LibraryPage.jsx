import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileText,
  Film,
  FolderOpen,
  Grid,
  Image as ImageIcon,
  Layers,
  List,
  Search,
  Send,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import ModalDialog from '../components/ModalDialog';

const LIBRARY_TYPES = ['All', 'Research', 'Scripts', 'Images', 'Videos', 'Content Plans', 'Social Posts'];

const TYPE_ICON = {
  Research: Search,
  Scripts: FileText,
  Images: ImageIcon,
  Videos: Film,
  'Content Plans': Layers,
  'Social Posts': Send,
};

export default function LibraryPage() {
  const navigate = useNavigate();
  const { libraryItems, updateLibraryItem, deleteLibraryItem, setWorkspaceSeed } = useApp();

  const [selectedType, setSelectedType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedItem, setSelectedItem] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  const filteredItems = useMemo(() => {
    return libraryItems.filter((item) => {
      const matchesType = selectedType === 'All' || item.type === selectedType;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.platform.toLowerCase().includes(q);
      return matchesType && matchesQuery;
    });
  }, [libraryItems, selectedType, searchQuery]);

  const openDetailModal = (item) => {
    setSelectedItem(item);
    setEditTitle(item.title);
    setEditContent(item.content || item.summary);
  };

  const handleSaveDetail = (e) => {
    e.preventDefault();
    if (!selectedItem) return;
    updateLibraryItem(selectedItem.id, {
      title: editTitle.trim() || selectedItem.title,
      content: editContent,
    });
    setSelectedItem(null);
  };

  const handleOpenInWorkspace = (item) => {
    setWorkspaceSeed({
      prompt: `Continue refining "${item.title}": ${item.summary}`,
      autoRun: true,
      ts: Date.now(),
    });
    setSelectedItem(null);
    navigate('/app/workspace');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-[#B8A7FF] uppercase">
            <FolderOpen className="h-4 w-4 text-[#7657FF]" aria-hidden="true" />
            My Library
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#F7F5FF] sm:text-3xl">
            Creative Vault & Saved Projects
          </h1>
          <p className="mt-1 text-sm text-[#B8A7FF]/80">
            All research briefs, scripts, visual concepts, storyboards, and social drafts in one place.
          </p>
        </div>

        <div className="inline-flex self-start rounded-xl border border-[#B8A7FF]/20 bg-[#18153D] p-1" role="group" aria-label="Layout toggle">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-pressed={viewMode === 'grid'}
            aria-label="Grid view"
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              viewMode === 'grid' ? 'bg-[#7657FF] text-white' : 'text-[#B8A7FF]'
            }`}
          >
            <Grid className="h-3.5 w-3.5" aria-hidden="true" />
            Grid
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            aria-pressed={viewMode === 'list'}
            aria-label="List view"
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              viewMode === 'list' ? 'bg-[#7657FF] text-white' : 'text-[#B8A7FF]'
            }`}
          >
            <List className="h-3.5 w-3.5" aria-hidden="true" />
            List
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter library by type">
          {LIBRARY_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedType(type)}
              aria-pressed={selectedType === type}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedType === type
                  ? 'bg-gradient-to-r from-[#7657FF] to-[#54D6FF] text-white'
                  : 'border border-[#B8A7FF]/20 bg-[#18153D] text-[#B8A7FF] hover:text-[#F7F5FF]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="library-search" className="visually-hidden">
            Search library projects
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#B8A7FF]/65"
            aria-hidden="true"
          />
          <input
            id="library-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved content..."
            className="w-full rounded-xl border border-[#B8A7FF]/20 bg-[#18153D] py-2 pr-3 pl-10 text-sm text-[#F7F5FF] placeholder:text-[#B8A7FF]/55 focus:border-[#7657FF]"
          />
        </div>
      </div>

      {/* Empty State or Items */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#B8A7FF]/25 bg-[#18153D] p-12 text-center">
          <FolderOpen className="mx-auto h-8 w-8 text-[#B8A7FF]" aria-hidden="true" />
          <h2 className="mt-3 font-display text-lg font-bold text-[#F7F5FF]">No matching items in My Library</h2>
          <p className="mt-1 text-sm text-[#B8A7FF]/80">
            Clear your search filters or create something new in the AI Workspace.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedType('All');
              setSearchQuery('');
            }}
            className="mt-4 rounded-xl bg-[#7657FF] px-4 py-2 text-xs font-semibold text-white"
          >
            Show All Items
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const Icon = TYPE_ICON[item.type] || FileText;
            return (
              <article key={item.id} className="gradient-border-card flex flex-col justify-between rounded-2xl p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#7657FF]/20 px-2.5 py-1 text-[0.7rem] font-semibold text-[#B8A7FF]">
                      <Icon className="h-3.5 w-3.5 text-[#54D6FF]" aria-hidden="true" />
                      {item.type}
                    </span>
                    <span className="font-mono text-[0.7rem] text-[#B8A7FF]/70">{item.updatedAt}</span>
                  </div>
                  <h2 className="mt-3.5 font-display text-lg font-bold text-[#F7F5FF]">{item.title}</h2>
                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#B8A7FF]/85">{item.summary}</p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#B8A7FF]/15 pt-3.5">
                  <span className="rounded-md bg-[#11102B] px-2 py-0.5 text-[0.68rem] font-medium text-[#FF8A5B]">
                    {item.platform}
                  </span>
                  <button
                    type="button"
                    onClick={() => openDetailModal(item)}
                    className="rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3 py-1.5 text-xs font-semibold text-[#F7F5FF] hover:border-[#7657FF]"
                  >
                    Inspect & Edit
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((item) => {
            const Icon = TYPE_ICON[item.type] || FileText;
            return (
              <div
                key={item.id}
                className="studio-panel flex flex-col justify-between gap-4 rounded-xl p-4 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7657FF]/25 text-[#54D6FF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[0.7rem]">
                      <span className="font-semibold text-[#B8A7FF]">{item.type}</span>
                      <span className="text-[#FF8A5B]">• {item.platform}</span>
                      <span className="font-mono text-[#B8A7FF]/60">• {item.updatedAt}</span>
                    </div>
                    <h2 className="mt-0.5 truncate font-display text-base font-bold text-[#F7F5FF]">{item.title}</h2>
                    <p className="truncate text-xs text-[#B8A7FF]/80">{item.summary}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openDetailModal(item)}
                  className="shrink-0 rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3.5 py-2 text-xs font-semibold text-[#F7F5FF] hover:border-[#7657FF]"
                >
                  Open Details
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Project Detail & Edit Modal */}
      <ModalDialog
        open={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        title="Project Details"
        subtitle={selectedItem ? `${selectedItem.type} • ${selectedItem.platform}` : ''}
      >
        {selectedItem && (
          <form onSubmit={handleSaveDetail} className="space-y-4">
            <div>
              <label htmlFor="lib-edit-title" className="block text-sm font-medium text-[#F7F5FF]">
                Title
              </label>
              <input
                id="lib-edit-title"
                type="text"
                required
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3.5 py-2.5 text-sm text-[#F7F5FF] focus:border-[#7657FF]"
              />
            </div>

            <div>
              <label htmlFor="lib-edit-content" className="block text-sm font-medium text-[#F7F5FF]">
                Saved Content
              </label>
              <textarea
                id="lib-edit-content"
                rows={8}
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] p-3 text-sm leading-relaxed text-[#F7F5FF] focus:border-[#7657FF]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    deleteLibraryItem(selectedItem.id);
                    setSelectedItem(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF5C8A]/40 bg-[#FF5C8A]/10 px-3 py-2 text-xs font-semibold text-[#FF5C8A]"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Delete
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenInWorkspace(selectedItem)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#54D6FF]/40 bg-[#54D6FF]/12 px-3 py-2 text-xs font-semibold text-[#54D6FF]"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Open in Workspace
                </button>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="rounded-xl border border-[#B8A7FF]/20 px-4 py-2 text-sm font-medium text-[#B8A7FF]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-[#7657FF] to-[#FF5C8A] px-5 py-2 text-sm font-semibold text-white"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </form>
        )}
      </ModalDialog>
    </div>
  );
}
