import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Bookmark, Compass, Flame, Search, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

const CATEGORIES = ['All', 'Technology', 'Comedy', 'Education', 'Lifestyle', 'Entertainment'];

const POPULAR_FORMATS = [
  { name: '60s Story Reel', metric: 'Best for Discovery', color: 'text-[#FF5C8A]' },
  { name: '7-Slide Carousel', metric: 'Highest Save Rate', color: 'text-[#54D6FF]' },
  { name: '8-Min Deep Essay', metric: 'Strongest Loyalty', color: 'text-[#B8A7FF]' },
  { name: 'Split-Screen Skit', metric: 'Top Share Velocity', color: 'text-[#FF8A5B]' },
];

export default function DiscoverPage() {
  const navigate = useNavigate();
  const { discoverIdeas, savedIdeaIds, toggleSaveIdea, setWorkspaceSeed } = useApp();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);

  const filteredIdeas = useMemo(() => {
    return discoverIdeas.filter((idea) => {
      const matchesCat = selectedCategory === 'All' || idea.category === selectedCategory;
      const matchesSaved = !savedOnly || savedIdeaIds.includes(idea.id);
      const q = searchTerm.trim().toLowerCase();
      const matchesQuery =
        !q ||
        idea.title.toLowerCase().includes(q) ||
        idea.summary.toLowerCase().includes(q) ||
        idea.niche.toLowerCase().includes(q);
      return matchesCat && matchesSaved && matchesQuery;
    });
  }, [discoverIdeas, selectedCategory, savedOnly, savedIdeaIds, searchTerm]);

  const openIdeaInWorkspace = (prompt) => {
    setWorkspaceSeed({ prompt, autoRun: true, ts: Date.now() });
    navigate('/app/workspace');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-[#54D6FF] uppercase">
            <Compass className="h-4 w-4" aria-hidden="true" />
            Discover Ideas
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#F7F5FF] sm:text-3xl">
            Trending Topics, Formats & Creative Sparks
          </h1>
          <p className="mt-1 text-sm text-[#B8A7FF]/80">
            Save promising directions for later or launch any prompt straight into your adaptive AI Workspace.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSavedOnly((prev) => !prev)}
          aria-pressed={savedOnly}
          className={`inline-flex items-center gap-2 self-start rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
            savedOnly
              ? 'border-[#7657FF] bg-[#7657FF]/25 text-[#F7F5FF]'
              : 'border-[#B8A7FF]/20 bg-[#18153D] text-[#B8A7FF] hover:text-[#F7F5FF]'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
          Saved Ideas ({savedIdeaIds.length})
        </button>
      </div>

      {/* Popular Formats Strip */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {POPULAR_FORMATS.map((fmt) => (
          <div key={fmt.name} className="studio-panel rounded-2xl px-4 py-3.5">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-bold text-[#F7F5FF]">{fmt.name}</span>
              <Flame className={`h-4 w-4 ${fmt.color}`} aria-hidden="true" />
            </div>
            <p className={`mt-1 text-xs font-medium ${fmt.color}`}>{fmt.metric}</p>
          </div>
        ))}
      </div>

      {/* Filters + Search */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={selectedCategory === cat}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#7657FF] to-[#FF5C8A] text-white'
                  : 'border border-[#B8A7FF]/20 bg-[#18153D] text-[#B8A7FF] hover:text-[#F7F5FF]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="discover-search" className="visually-hidden">
            Search trending ideas
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#B8A7FF]/65"
            aria-hidden="true"
          />
          <input
            id="discover-search"
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter topics or niches..."
            className="w-full rounded-xl border border-[#B8A7FF]/20 bg-[#18153D] py-2 pr-3 pl-10 text-sm text-[#F7F5FF] placeholder:text-[#B8A7FF]/55 focus:border-[#7657FF]"
          />
        </div>
      </div>

      {/* Ideas Grid */}
      {filteredIdeas.length === 0 ? (
        <div className="studio-panel rounded-2xl border-dashed p-12 text-center">
          <Sparkles className="mx-auto h-8 w-8 text-[#B8A7FF]" aria-hidden="true" />
          <h2 className="mt-3 font-display text-lg font-bold text-[#F7F5FF]">No matching ideas found</h2>
          <p className="mt-1 text-sm text-[#B8A7FF]/80">Try switching categories or clearing your saved filter.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSavedOnly(false);
              setSearchTerm('');
            }}
            className="mt-4 rounded-xl bg-[#7657FF] px-4 py-2 text-xs font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredIdeas.map((idea) => {
            const isSaved = savedIdeaIds.includes(idea.id);
            return (
              <article key={idea.id} className="gradient-border-card flex flex-col justify-between rounded-2xl p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-md bg-gradient-to-r ${idea.accent} px-2.5 py-1 text-[0.68rem] font-bold text-white`}>
                      {idea.category}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#54D6FF]">{idea.trendScore}</span>
                  </div>

                  <h2 className="mt-4 font-display text-lg font-bold text-[#F7F5FF]">{idea.title}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#B8A7FF]/85">{idea.summary}</p>

                  <div className="mt-4 rounded-xl border border-[#B8A7FF]/15 bg-[#11102B]/85 p-3">
                    <p className="font-mono text-[0.68rem] font-semibold text-[#FF8A5B] uppercase">Suggested Prompt</p>
                    <p className="mt-1 text-xs text-[#F7F5FF]/90">“{idea.prompt}”</p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="rounded-md bg-[#11102B]/85 px-2 py-0.5 text-[0.68rem] text-[#B8A7FF]">
                      {idea.format}
                    </span>
                    <span className="rounded-md bg-[#11102B]/85 px-2 py-0.5 text-[0.68rem] text-[#B8A7FF]">
                      {idea.niche}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#B8A7FF]/15 pt-4">
                  <button
                    type="button"
                    onClick={() => openIdeaInWorkspace(idea.prompt)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7657FF] to-[#FF5C8A] px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95"
                  >
                    Open in AI Workspace
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSaveIdea(idea.id)}
                    aria-pressed={isSaved}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                      isSaved
                        ? 'border-[#54D6FF]/50 bg-[#54D6FF]/15 text-[#54D6FF]'
                        : 'border-[#B8A7FF]/20 bg-[#11102B]/85 text-[#B8A7FF] hover:text-[#F7F5FF]'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                    {isSaved ? 'Saved' : 'Save'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
