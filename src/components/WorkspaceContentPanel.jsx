import React from 'react';
import {
  BookmarkPlus,
  CalendarPlus,
  Check,
  Film,
  Image as ImageIcon,
  Layers,
  Mic,
  RefreshCw,
  Sparkles,
  Users,
  Wand2,
} from 'lucide-react';

export default function WorkspaceContentPanel({
  artifact,
  setArtifact,
  activeStage,
  intent,
  isGenerating,
  onSaveToLibrary,
  onRegenerate,
  onAddCalendarSuggestion,
  onPivotToWriting,
  onApplySuggestion,
  appliedSuggestions,
}) {
  if (!artifact) {
    return (
      <div className="studio-panel flex h-full min-h-[440px] flex-col items-center justify-center rounded-2xl border-dashed p-8 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7657FF] to-[#FF5C8A]">
          <Sparkles className="h-6 w-6 text-white" aria-hidden="true" />
        </div>
        <h2 className="mt-4 font-display text-xl font-bold text-[#F7F5FF]">Adaptive Content Panel</h2>
        <p className="mt-2 max-w-md text-sm text-[#B8A7FF]/80">
          Start a prompt on the left—such as researching AI trends, planning a YouTube channel, writing a blog, or
          storyboarding a video—to watch this panel adapt dynamically.
        </p>
      </div>
    );
  }

  return (
    <div className="studio-panel flex flex-col rounded-2xl">
      {/* Panel Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-2xl border-b border-[#B8A7FF]/15 bg-[#131131]/90 px-5 py-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[#7657FF]/25 px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold text-[#B8A7FF] uppercase">
              {artifact.panelType} view
            </span>
            <span className="font-mono text-xs text-[#54D6FF]">Stage: {activeStage}</span>
          </div>
          <input
            type="text"
            aria-label="Editable project title"
            value={artifact.title}
            onChange={(e) => setArtifact((prev) => ({ ...prev, title: e.target.value }))}
            className="mt-1.5 w-full rounded-lg border border-transparent bg-transparent px-1 py-0.5 font-display text-lg font-bold text-[#F7F5FF] hover:border-[#B8A7FF]/25 focus:border-[#7657FF] focus:bg-[#11102B]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onRegenerate}
            disabled={isGenerating}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8A7FF]/25 bg-[#18153D] px-3 py-2 text-xs font-semibold text-[#F7F5FF] transition-colors hover:border-[#54D6FF]/60 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isGenerating ? 'animate-spin' : ''}`} aria-hidden="true" />
            Regenerate
          </button>
          <button
            type="button"
            onClick={onSaveToLibrary}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7657FF] to-[#FF5C8A] px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95"
          >
            <BookmarkPlus className="h-3.5 w-3.5" aria-hidden="true" />
            Save to Library
          </button>
        </div>
      </div>

      {/* Panel Body */}
      <div className="space-y-6 p-5 sm:p-6">
        {isGenerating ? (
          <div className="space-y-4 py-10">
            <div className="h-5 w-2/3 animate-pulse rounded-lg bg-[#231E56]" />
            <div className="h-24 w-full animate-pulse rounded-xl bg-[#11102B]" />
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="h-28 animate-pulse rounded-xl bg-[#11102B]" />
              <div className="h-28 animate-pulse rounded-xl bg-[#11102B]" />
            </div>
          </div>
        ) : (
          <>
            {/* RESEARCH PANEL */}
            {artifact.panelType === 'research' && (
              <>
                <div>
                  <label htmlFor="research-summary-edit" className="font-mono text-xs font-semibold tracking-wider text-[#54D6FF] uppercase">
                    Research Summary (Editable)
                  </label>
                  <textarea
                    id="research-summary-edit"
                    rows={3}
                    value={artifact.summary}
                    onChange={(e) => setArtifact((prev) => ({ ...prev, summary: e.target.value }))}
                    className="mt-2 w-full rounded-xl border border-[#B8A7FF]/20 bg-[#11102B]/90 p-3.5 text-sm leading-relaxed text-[#F7F5FF] focus:border-[#7657FF]"
                  />
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-[#B8A7FF] uppercase">Key Insights</h3>
                  <ul className="mt-2.5 space-y-2">
                    {artifact.insights.map((insight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 rounded-xl border border-[#B8A7FF]/15 bg-[#11102B]/85 p-3">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#54D6FF]/20 text-xs font-bold text-[#54D6FF]">
                          {idx + 1}
                        </span>
                        <input
                          type="text"
                          aria-label={`Insight ${idx + 1}`}
                          value={insight}
                          onChange={(e) => {
                            const updated = [...artifact.insights];
                            updated[idx] = e.target.value;
                            setArtifact((prev) => ({ ...prev, insights: updated }));
                          }}
                          className="w-full bg-transparent text-sm text-[#F7F5FF] focus:outline-none"
                        />
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-[#B8A7FF] uppercase">Trending Topics</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {artifact.trendingTopics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-lg border border-[#54D6FF]/30 bg-[#54D6FF]/10 px-3 py-1 text-xs font-medium text-[#54D6FF]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-[#FF8A5B] uppercase">
                    Suggested Content Angles
                  </h3>
                  <div className="mt-2.5 grid gap-3">
                    {artifact.angles.map((angle) => (
                      <div
                        key={angle.id}
                        className="flex flex-col justify-between gap-3 rounded-xl border border-[#B8A7FF]/15 bg-[#11102B]/85 p-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <span className="font-mono text-[0.68rem] font-semibold text-[#FF8A5B] uppercase">{angle.format}</span>
                          <p className="mt-0.5 font-display text-sm font-bold text-[#F7F5FF]">{angle.title}</p>
                          <p className="mt-1 text-xs text-[#B8A7FF]/80">{angle.hook}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onPivotToWriting(angle.title)}
                          className="shrink-0 rounded-xl border border-[#7657FF]/45 bg-[#18153D] px-3 py-2 text-xs font-semibold text-[#F7F5FF] hover:bg-[#7657FF]"
                        >
                          Draft Angle →
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-[#B8A7FF] uppercase">Mock Source Cards</h3>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
                    {artifact.sources.map((src) => (
                      <div key={src.id} className="rounded-xl border border-[#B8A7FF]/15 bg-[#11102B]/85 p-3.5">
                        <span className="font-mono text-[0.65rem] font-semibold text-[#54D6FF] uppercase">{src.type}</span>
                        <p className="mt-1 text-xs font-bold text-[#F7F5FF]">{src.name}</p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#B8A7FF]/80">{src.takeaway}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* PLANNING PANEL */}
            {artifact.panelType === 'planning' && (
              <>
                <div>
                  <label htmlFor="plan-strategy-edit" className="font-mono text-xs font-semibold tracking-wider text-[#FF8A5B] uppercase">
                    Content Strategy (Editable)
                  </label>
                  <textarea
                    id="plan-strategy-edit"
                    rows={3}
                    value={artifact.strategySummary}
                    onChange={(e) => setArtifact((prev) => ({ ...prev, strategySummary: e.target.value }))}
                    className="mt-2 w-full rounded-xl border border-[#B8A7FF]/20 bg-[#11102B]/90 p-3.5 text-sm text-[#F7F5FF] focus:border-[#7657FF]"
                  />
                </div>

                <div className="rounded-xl border border-[#B8A7FF]/15 bg-[#11102B]/85 p-4">
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-[#54D6FF] uppercase">Target Audience Persona</h3>
                  <p className="mt-2 text-sm font-semibold text-[#F7F5FF]">{artifact.audiencePersona.segment}</p>
                  <p className="mt-1 text-xs text-[#B8A7FF]/80">Pain point: {artifact.audiencePersona.painPoint}</p>
                  <p className="mt-1 text-xs text-[#54D6FF]">Channel promise: {artifact.audiencePersona.promise}</p>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-[#B8A7FF] uppercase">Content Pillars</h3>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
                    {artifact.pillars.map((p) => (
                      <div key={p.name} className="rounded-xl border border-[#B8A7FF]/15 bg-[#11102B]/85 p-4">
                        <span className={`inline-block rounded-md bg-gradient-to-r ${p.color} px-2.5 py-0.5 text-xs font-bold text-white`}>
                          {p.share}
                        </span>
                        <p className="mt-2.5 font-display text-sm font-bold text-[#F7F5FF]">{p.name}</p>
                        <p className="mt-1 text-xs text-[#B8A7FF]/80">{p.cadence}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-[#FF5C8A] uppercase">
                    Suggested Calendar Drops
                  </h3>
                  <div className="mt-2.5 space-y-2.5">
                    {artifact.calendarSuggestions.map((sug) => (
                      <div
                        key={sug.id}
                        className="flex flex-col justify-between gap-3 rounded-xl border border-[#B8A7FF]/15 bg-[#11102B]/85 p-3.5 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="flex items-center gap-2 text-[0.68rem]">
                            <span className="font-mono font-semibold text-[#FF8A5B]">{sug.date}</span>
                            <span className="rounded bg-[#18153D] px-1.5 py-0.5 text-[#F7F5FF]">{sug.platform}</span>
                          </div>
                          <p className="mt-1 text-sm font-semibold text-[#F7F5FF]">{sug.title}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onAddCalendarSuggestion(sug)}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#54D6FF]/35 bg-[#54D6FF]/10 px-3 py-2 text-xs font-semibold text-[#54D6FF] hover:bg-[#54D6FF]/20"
                        >
                          <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                          Add to Calendar
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* WRITING PANEL */}
            {artifact.panelType === 'writing' && (
              <>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="rounded-lg border border-[#B8A7FF]/20 bg-[#11102B]/85 px-2.5 py-1 text-[#B8A7FF]">
                    Tone: <strong className="text-[#F7F5FF]">{artifact.tone}</strong>
                  </span>
                  <span className="rounded-lg border border-[#B8A7FF]/20 bg-[#11102B]/85 px-2.5 py-1 text-[#B8A7FF]">
                    Audience: <strong className="text-[#F7F5FF]">{artifact.audience}</strong>
                  </span>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-[#54D6FF] uppercase">Outline</h3>
                  <ol className="mt-2 grid gap-2 sm:grid-cols-2">
                    {artifact.outline.map((item, idx) => (
                      <li
                        key={idx}
                        className="rounded-xl border border-[#B8A7FF]/15 bg-[#11102B]/85 px-3 py-2 text-xs text-[#F7F5FF]"
                      >
                        <span className="mr-1.5 font-mono font-bold text-[#7657FF]">{idx + 1}.</span>
                        {item}
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <label htmlFor="writing-draft-editor" className="font-mono text-xs font-semibold tracking-wider text-[#B8A7FF] uppercase">
                    Editable Script / Article Draft
                  </label>
                  <textarea
                    id="writing-draft-editor"
                    rows={12}
                    value={artifact.draft}
                    onChange={(e) => setArtifact((prev) => ({ ...prev, draft: e.target.value }))}
                    className="mt-2 w-full rounded-xl border border-[#B8A7FF]/20 bg-[#11102B]/90 p-4 font-sans text-sm leading-relaxed text-[#F7F5FF] focus:border-[#7657FF]"
                  />
                </div>

                <div>
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-[#FF8A5B] uppercase">
                    AI Improvement Suggestions
                  </h3>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                    {artifact.suggestions.map((sug) => {
                      const applied = appliedSuggestions.includes(sug.id);
                      return (
                        <div key={sug.id} className="rounded-xl border border-[#B8A7FF]/15 bg-[#11102B]/85 p-3.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F7F5FF]">
                              <Wand2 className="h-3.5 w-3.5 text-[#FF8A5B]" aria-hidden="true" />
                              {sug.label}
                            </span>
                            <button
                              type="button"
                              disabled={applied}
                              onClick={() => onApplySuggestion(sug)}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#7657FF] px-2.5 py-1 text-[0.7rem] font-semibold text-white hover:bg-[#6646F2] disabled:opacity-50"
                            >
                              {applied ? (
                                <>
                                  <Check className="h-3 w-3 text-[#54D6FF]" aria-hidden="true" />
                                  Applied
                                </>
                              ) : (
                                'Apply'
                              )}
                            </button>
                          </div>
                          <p className="mt-1.5 text-xs text-[#B8A7FF]/80">{sug.preview}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* MEDIA CREATION PANEL */}
            {artifact.panelType === 'media' && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#FF8A5B]/30 bg-[#FF8A5B]/10 px-3.5 py-2.5 text-xs text-[#F7F5FF]">
                  <span className="inline-flex items-center gap-2 font-medium">
                    {intent === 'image' ? (
                      <ImageIcon className="h-4 w-4 text-[#FF8A5B]" aria-hidden="true" />
                    ) : (
                      <Film className="h-4 w-4 text-[#FF8A5B]" aria-hidden="true" />
                    )}
                    {artifact.meta}
                  </span>
                  <span className="rounded-md bg-[#11102B] px-2 py-0.5 font-mono text-[0.68rem] font-semibold text-[#FF8A5B]">
                    Demo Placeholder Preview
                  </span>
                </div>

                {/* Character References */}
                <div>
                  <h3 className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-[#B8A7FF] uppercase">
                    <Users className="h-3.5 w-3.5 text-[#54D6FF]" aria-hidden="true" />
                    Character References (Creator Memory)
                  </h3>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                    {artifact.characters.map((char) => (
                      <div key={char.id} className="rounded-xl border border-[#7657FF]/35 bg-[#11102B]/85 p-3.5">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-sm font-bold text-[#F7F5FF]">{char.name}</span>
                          <span className="rounded-md bg-[#7657FF]/25 px-2 py-0.5 text-[0.65rem] text-[#B8A7FF]">
                            {char.role}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-[#B8A7FF]/80">{char.visualReference}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Storyboard & Demo Preview Cards */}
                <div>
                  <h3 className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-[#FF5C8A] uppercase">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    Storyboard & Scene Previews (Editable)
                  </h3>
                  <div className="mt-2.5 grid gap-4 sm:grid-cols-2">
                    {artifact.scenes.map((scene, idx) => (
                      <div key={scene.id} className="overflow-hidden rounded-xl border border-[#B8A7FF]/20 bg-[#11102B]/90">
                        <div className={`relative flex h-28 flex-col justify-between bg-gradient-to-br ${scene.gradient} p-3`}>
                          <div className="flex items-center justify-between font-mono text-[0.65rem] font-semibold">
                            <span className="rounded bg-black/45 px-2 py-0.5 text-white">
                              {scene.number} • {scene.timing}
                            </span>
                            <span className="rounded bg-black/45 px-2 py-0.5 text-[#54D6FF]">Demo Frame</span>
                          </div>
                          <p className="font-display text-sm font-bold text-white drop-shadow">{scene.title}</p>
                        </div>
                        <div className="space-y-2 p-3.5">
                          <textarea
                            rows={2}
                            aria-label={`${scene.number} visual direction`}
                            value={scene.visual}
                            onChange={(e) => {
                              const nextScenes = [...artifact.scenes];
                              nextScenes[idx] = { ...scene, visual: e.target.value };
                              setArtifact((prev) => ({ ...prev, scenes: nextScenes }));
                            }}
                            className="w-full rounded-lg border border-[#B8A7FF]/15 bg-[#18153D] p-2 text-xs text-[#F7F5FF] focus:border-[#7657FF]"
                          />
                          <input
                            type="text"
                            aria-label={`${scene.number} dialogue`}
                            value={scene.dialogue}
                            onChange={(e) => {
                              const nextScenes = [...artifact.scenes];
                              nextScenes[idx] = { ...scene, dialogue: e.target.value };
                              setArtifact((prev) => ({ ...prev, scenes: nextScenes }));
                            }}
                            className="w-full rounded-lg border border-[#B8A7FF]/15 bg-transparent px-2 py-1.5 text-xs text-[#B8A7FF] focus:border-[#7657FF]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Voiceover & Caption */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="voiceover-notes"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-[#54D6FF] uppercase"
                    >
                      <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                      Voiceover & Audio Cue
                    </label>
                    <textarea
                      id="voiceover-notes"
                      rows={3}
                      value={artifact.voiceover}
                      onChange={(e) => setArtifact((prev) => ({ ...prev, voiceover: e.target.value }))}
                      className="mt-2 w-full rounded-xl border border-[#B8A7FF]/20 bg-[#11102B]/90 p-3 text-xs text-[#F7F5FF] focus:border-[#7657FF]"
                    />
                  </div>
                  <div>
                    <label htmlFor="video-caption" className="font-mono text-xs font-semibold tracking-wider text-[#FF8A5B] uppercase">
                      Social Caption & Hashtags
                    </label>
                    <textarea
                      id="video-caption"
                      rows={3}
                      value={artifact.caption}
                      onChange={(e) => setArtifact((prev) => ({ ...prev, caption: e.target.value }))}
                      className="mt-2 w-full rounded-xl border border-[#B8A7FF]/20 bg-[#11102B]/90 p-3 text-xs text-[#F7F5FF] focus:border-[#7657FF]"
                    />
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
