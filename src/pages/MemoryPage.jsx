import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Clock, Plus, Sparkles, Trash2, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ModalDialog from '../components/ModalDialog';

export default function MemoryPage() {
  const navigate = useNavigate();
  const {
    creatorMemory,
    updateMemoryPreferences,
    addCharacterToMemory,
    removeCharacterFromMemory,
    setWorkspaceSeed,
  } = useApp();

  const [tone, setTone] = useState(creatorMemory.preferences.tone);
  const [pacing, setPacing] = useState(creatorMemory.preferences.pacing);
  const [visualStyle, setVisualStyle] = useState(creatorMemory.preferences.visualStyle);

  const [charModalOpen, setCharModalOpen] = useState(false);
  const [charForm, setCharForm] = useState({
    name: '',
    series: 'Campus Chaos',
    role: 'Supporting Character',
    personality: '',
    visualReference: '',
    voiceStyle: '',
  });

  const handleSavePreferences = (e) => {
    e.preventDefault();
    updateMemoryPreferences({ tone, pacing, visualStyle });
  };

  const handleAddCharacter = (e) => {
    e.preventDefault();
    if (!charForm.name.trim()) return;
    addCharacterToMemory(charForm);
    setCharForm({
      name: '',
      series: 'Campus Chaos',
      role: 'Supporting Character',
      personality: '',
      visualReference: '',
      voiceStyle: '',
    });
    setCharModalOpen(false);
  };

  const launchSeriesInWorkspace = (series) => {
    setWorkspaceSeed({
      prompt: `I want to create a comedy video for ${series.title}: ${series.nextEpisodeIdea}`,
      autoRun: true,
      ts: Date.now(),
    });
    navigate('/app/workspace');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-[#54D6FF] uppercase">
            <Brain className="h-4 w-4" aria-hidden="true" />
            Creator Memory
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#F7F5FF] sm:text-3xl">
            Persistent Creative Style, Cast & Continuity
          </h1>
          <p className="mt-1 text-sm text-[#B8A7FF]/80">
            CreateAI remembers your recurring characters, voice, target audience, and series context across every new
            project.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCharModalOpen(true)}
          className="inline-flex items-center gap-1.5 self-start rounded-xl bg-gradient-to-r from-[#7657FF] to-[#FF5C8A] px-4 py-2 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Character
        </button>
      </div>

      {/* Preferences & Target Audience */}
      <div className="grid gap-6 lg:grid-cols-12">
        <form onSubmit={handleSavePreferences} className="gradient-border-card space-y-4 rounded-2xl p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-[#F7F5FF]">Creator Preferences & Style</h2>

          <div>
            <label htmlFor="mem-tone" className="block font-mono text-xs font-semibold text-[#B8A7FF] uppercase">
              Preferred Content Tone
            </label>
            <input
              id="mem-tone"
              type="text"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/20 bg-[#11102B]/90 px-3.5 py-2.5 text-sm text-[#F7F5FF] focus:border-[#7657FF]"
            />
          </div>

          <div>
            <label htmlFor="mem-pacing" className="block font-mono text-xs font-semibold text-[#B8A7FF] uppercase">
              Story Pacing
            </label>
            <input
              id="mem-pacing"
              type="text"
              value={pacing}
              onChange={(e) => setPacing(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/20 bg-[#11102B]/90 px-3.5 py-2.5 text-sm text-[#F7F5FF] focus:border-[#7657FF]"
            />
          </div>

          <div>
            <label htmlFor="mem-visual" className="block font-mono text-xs font-semibold text-[#B8A7FF] uppercase">
              Visual Aesthetic
            </label>
            <input
              id="mem-visual"
              type="text"
              value={visualStyle}
              onChange={(e) => setVisualStyle(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/20 bg-[#11102B]/90 px-3.5 py-2.5 text-sm text-[#F7F5FF] focus:border-[#7657FF]"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="rounded-xl bg-[#7657FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6646F2]"
            >
              Update Style Memory
            </button>
          </div>
        </form>

        <div className="studio-panel space-y-4 rounded-2xl p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-bold text-[#F7F5FF]">Target Audience Context</h2>
          <div className="rounded-xl border border-[#B8A7FF]/15 bg-[#11102B]/85 p-4">
            <span className="font-mono text-[0.68rem] font-semibold text-[#54D6FF] uppercase">Primary Segment</span>
            <p className="mt-1 text-sm font-semibold text-[#F7F5FF]">{creatorMemory.targetAudience.primary}</p>
            <p className="mt-1 text-xs text-[#B8A7FF]/80">{creatorMemory.targetAudience.secondary}</p>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold text-[#B8A7FF] uppercase">Core Interests</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {creatorMemory.targetAudience.interests.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-[#FF5C8A]/30 bg-[#FF5C8A]/10 px-3 py-1 text-xs font-medium text-[#FF5C8A]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold text-[#B8A7FF] uppercase">Primary Formats</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {creatorMemory.preferences.primaryFormats.map((fmt) => (
                <span
                  key={fmt}
                  className="rounded-lg border border-[#7657FF]/35 bg-[#7657FF]/15 px-2.5 py-1 text-xs font-medium text-[#F7F5FF]"
                >
                  {fmt}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recurring Characters */}
      <section aria-labelledby="characters-heading">
        <div className="mb-4 flex items-center gap-2">
          <Users className="h-5 w-5 text-[#FF8A5B]" aria-hidden="true" />
          <h2 id="characters-heading" className="font-display text-xl font-bold text-[#F7F5FF]">
            Recurring Characters
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {creatorMemory.characters.map((char) => (
            <article key={char.id} className="gradient-border-card flex flex-col justify-between rounded-2xl p-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`rounded-md bg-gradient-to-r ${char.accentGradient || 'from-[#7657FF] to-[#FF5C8A]'} px-2.5 py-1 text-[0.68rem] font-bold text-white`}
                  >
                    {char.series}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeCharacterFromMemory(char.id)}
                    aria-label={`Remove ${char.name}`}
                    className="rounded-lg p-1 text-[#B8A7FF]/60 hover:bg-[#11102B] hover:text-[#FF5C8A]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <h3 className="mt-3.5 font-display text-lg font-bold text-[#F7F5FF]">{char.name}</h3>
                <p className="text-xs font-semibold text-[#54D6FF]">{char.role}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#B8A7FF]/85">{char.personality}</p>

                <div className="mt-4 rounded-xl border border-[#B8A7FF]/15 bg-[#11102B]/85 p-3">
                  <p className="font-mono text-[0.65rem] font-semibold text-[#FF8A5B] uppercase">Visual Reference</p>
                  <p className="mt-1 text-xs text-[#F7F5FF]/90">{char.visualReference}</p>
                  {char.voiceStyle && <p className="mt-1.5 text-[0.7rem] text-[#B8A7FF]/75">Voice: {char.voiceStyle}</p>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Ongoing Series & Memory Timeline */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section aria-labelledby="series-heading" className="space-y-4 lg:col-span-6">
          <h2 id="series-heading" className="font-display text-xl font-bold text-[#F7F5FF]">
            Ongoing Series Continuity
          </h2>
          {creatorMemory.ongoingSeries.map((series) => (
            <div key={series.id} className="studio-panel rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#F7F5FF]">{series.title}</h3>
                <span className="rounded-md bg-[#7657FF]/25 px-3 py-1 font-mono text-xs font-semibold text-[#B8A7FF]">
                  {series.episodesCompleted} episodes shipped
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-[#54D6FF]">{series.platform}</p>
              <p className="mt-3 text-sm text-[#F7F5FF]">{series.nextEpisodeIdea}</p>
              <p className="mt-1.5 text-xs text-[#B8A7FF]/80">Continuity note: {series.continuityNotes}</p>
              <button
                type="button"
                onClick={() => launchSeriesInWorkspace(series)}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7657FF] to-[#FF5C8A] px-3.5 py-2 text-xs font-semibold text-white"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Draft Next Episode
              </button>
            </div>
          ))}
        </section>

        <section aria-labelledby="timeline-heading" className="space-y-4 lg:col-span-6">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-[#54D6FF]" aria-hidden="true" />
            <h2 id="timeline-heading" className="font-display text-xl font-bold text-[#F7F5FF]">
              Memory Timeline
            </h2>
          </div>

          <ol className="space-y-3 border-l-2 border-[#7657FF]/40 pl-5">
            {creatorMemory.timeline.map((evt) => (
              <li key={evt.id} className="studio-panel relative rounded-xl p-4">
                <span
                  aria-hidden="true"
                  className="absolute top-5 -left-[1.65rem] h-3 w-3 rounded-full border-2 border-[#11102B] bg-[#54D6FF]"
                />
                <div className="flex items-center justify-between gap-2 font-mono text-[0.7rem]">
                  <span className="font-semibold text-[#FF8A5B]">{evt.type}</span>
                  <span className="text-[#B8A7FF]/70">{evt.date}</span>
                </div>
                <p className="mt-1 font-display text-sm font-bold text-[#F7F5FF]">{evt.title}</p>
                <p className="mt-1 text-xs text-[#B8A7FF]/80">{evt.context}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* Add Character Modal */}
      <ModalDialog
        open={charModalOpen}
        onClose={() => setCharModalOpen(false)}
        title="Add Character to Creator Memory"
        subtitle="Saved characters are automatically referenced when storyboarding videos."
      >
        <form onSubmit={handleAddCharacter} className="space-y-3.5">
          <div>
            <label htmlFor="char-name" className="block text-sm font-medium text-[#F7F5FF]">
              Character Name
            </label>
            <input
              id="char-name"
              type="text"
              required
              autoFocus
              value={charForm.name}
              onChange={(e) => setCharForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g. Kabir 'The Slides Guy' Rao"
              className="mt-1 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3.5 py-2 text-sm text-[#F7F5FF]"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="char-series" className="block text-sm font-medium text-[#F7F5FF]">
                Series Name
              </label>
              <input
                id="char-series"
                type="text"
                value={charForm.series}
                onChange={(e) => setCharForm((p) => ({ ...p, series: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3.5 py-2 text-sm text-[#F7F5FF]"
              />
            </div>
            <div>
              <label htmlFor="char-role" className="block text-sm font-medium text-[#F7F5FF]">
                Role
              </label>
              <input
                id="char-role"
                type="text"
                value={charForm.role}
                onChange={(e) => setCharForm((p) => ({ ...p, role: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3.5 py-2 text-sm text-[#F7F5FF]"
              />
            </div>
          </div>
          <div>
            <label htmlFor="char-personality" className="block text-sm font-medium text-[#F7F5FF]">
              Personality
            </label>
            <textarea
              id="char-personality"
              rows={2}
              required
              value={charForm.personality}
              onChange={(e) => setCharForm((p) => ({ ...p, personality: e.target.value }))}
              placeholder="Describe quirks, catchphrases, or energy..."
              className="mt-1 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] p-3 text-sm text-[#F7F5FF]"
            />
          </div>
          <div>
            <label htmlFor="char-visual" className="block text-sm font-medium text-[#F7F5FF]">
              Visual Reference
            </label>
            <input
              id="char-visual"
              type="text"
              required
              value={charForm.visualReference}
              onChange={(e) => setCharForm((p) => ({ ...p, visualReference: e.target.value }))}
              placeholder="Wardrobe, lighting, props..."
              className="mt-1 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3.5 py-2 text-sm text-[#F7F5FF]"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCharModalOpen(false)}
              className="rounded-xl border border-[#B8A7FF]/20 px-4 py-2 text-sm font-medium text-[#B8A7FF]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-[#7657FF] to-[#FF5C8A] px-5 py-2 text-sm font-semibold text-white"
            >
              Save Character
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
}
