import React, { useEffect, useRef, useState } from 'react';
import { Check, RotateCcw, Send, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import WorkspaceContentPanel from '../components/WorkspaceContentPanel';
import {
  WORKFLOW_STAGES,
  buildAssistantReply,
  buildWorkspaceArtifact,
  detectIntent,
  getFollowUpQuestions,
  getIntentMeta,
} from '../utils/aiSimulator';

const STARTER_PROMPTS = [
  'I want to create a comedy video about college life.',
  'I want to research AI trends for Instagram.',
  'Help me plan a YouTube channel about technology.',
  'Write a blog about the future of AI.',
];

export default function WorkspacePage() {
  const {
    creatorMemory,
    workspaceSeed,
    setWorkspaceSeed,
    addLibraryItem,
    addCalendarItem,
    addToast,
  } = useApp();

  const [messages, setMessages] = useState([
    {
      id: 'msg-welcome',
      role: 'assistant',
      text: 'Tell me what you want to create—research trends, plan a channel, write an article, or storyboard a video. I will adapt the workflow and ask only the right follow-up questions.',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [activePrompt, setActivePrompt] = useState('');
  const [intent, setIntent] = useState('research');
  const [stages, setStages] = useState([]);
  const [activeStage, setActiveStage] = useState('');
  const [answers, setAnswers] = useState({});
  const [variant, setVariant] = useState(0);
  const [artifact, setArtifact] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [appliedSuggestions, setAppliedSuggestions] = useState([]);

  const chatEndRef = useRef(null);

  const runAdaptiveGeneration = (promptText, nextAnswers = {}, nextVariant = 0, explicitIntent = null) => {
    const detected = explicitIntent || detectIntent(promptText);
    const nextStages = WORKFLOW_STAGES[detected] || WORKFLOW_STAGES.research;

    setIntent(detected);
    setStages(nextStages);
    setActiveStage(nextStages[0]);
    setAppliedSuggestions([]);
    setIsGenerating(true);

    const replyText = buildAssistantReply(detected, promptText, nextAnswers, creatorMemory);

    setTimeout(() => {
      const nextArtifact = buildWorkspaceArtifact(detected, promptText, nextAnswers, creatorMemory, nextVariant);
      setArtifact(nextArtifact);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-ai-${Date.now()}`,
          role: 'assistant',
          text: replyText,
        },
      ]);
      setIsGenerating(false);
    }, 300);
  };

  useEffect(() => {
    if (workspaceSeed?.prompt) {
      const incoming = workspaceSeed.prompt;
      setWorkspaceSeed(null);
      setActivePrompt(incoming);
      setAnswers({});
      setVariant(0);
      setMessages([
        {
          id: `msg-user-${Date.now()}`,
          role: 'user',
          text: incoming,
        },
      ]);
      runAdaptiveGeneration(incoming, {}, 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workspaceSeed]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages]);

  const handleSendChat = (e) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    setChatInput('');

    setMessages((prev) => [...prev, { id: `msg-u-${Date.now()}`, role: 'user', text: trimmed }]);

    if (!activePrompt || /(create|research|plan|write|video|blog|youtube|instagram)/i.test(trimmed)) {
      setActivePrompt(trimmed);
      setAnswers({});
      setVariant(0);
      runAdaptiveGeneration(trimmed, {}, 0);
    } else {
      const mergedPrompt = `${activePrompt} (${trimmed})`;
      setActivePrompt(mergedPrompt);
      runAdaptiveGeneration(mergedPrompt, answers, variant, intent);
    }
  };

  const handleSelectFollowUp = (questionId, questionLabel, optionValue) => {
    const nextAnswers = { ...answers, [questionId]: optionValue };
    setAnswers(nextAnswers);
    setMessages((prev) => [
      ...prev,
      { id: `msg-ans-${Date.now()}`, role: 'user', text: `${questionLabel}: ${optionValue}` },
    ]);
    runAdaptiveGeneration(activePrompt, nextAnswers, variant, intent);
  };

  const handleRegenerate = () => {
    if (!activePrompt) return;
    const nextVar = variant + 1;
    setVariant(nextVar);
    setIsGenerating(true);
    setTimeout(() => {
      setArtifact(buildWorkspaceArtifact(intent, activePrompt, answers, creatorMemory, nextVar));
      setIsGenerating(false);
      addToast('Generated a fresh variation', 'info');
    }, 300);
  };

  const handleSaveToLibrary = () => {
    if (!artifact) return;
    const meta = getIntentMeta(intent);
    const summaryText =
      artifact.summary ||
      artifact.strategySummary ||
      (artifact.draft ? artifact.draft.slice(0, 140) : artifact.meta) ||
      'Created in CreateAI Workspace';

    const contentText =
      artifact.draft ||
      (artifact.insights ? artifact.insights.join('\n\n') : '') ||
      (artifact.scenes ? artifact.scenes.map((s) => `${s.number} (${s.title}): ${s.dialogue}`).join('\n') : '') ||
      artifact.strategySummary ||
      '';

    addLibraryItem({
      title: artifact.title,
      type: meta.libraryType,
      platform: answers.platform || 'YouTube',
      summary: summaryText,
      content: contentText,
      tags: [meta.label.split(' ')[0], 'Workspace'],
    });
  };

  const handleAddCalendarSuggestion = (sug) => {
    addCalendarItem({
      title: sug.title,
      date: sug.date,
      platform: sug.platform,
      status: sug.status || 'Draft',
      notes: `Generated from AI Workspace (${artifact?.title || 'Content Plan'})`,
    });
  };

  const handlePivotToWriting = (angleTitle) => {
    const nextPrompt = `Write a script and outline for: ${angleTitle}`;
    setActivePrompt(nextPrompt);
    setAnswers({});
    setMessages((prev) => [...prev, { id: `msg-p-${Date.now()}`, role: 'user', text: nextPrompt }]);
    runAdaptiveGeneration(nextPrompt, {}, 0, 'writing');
  };

  const handleApplySuggestion = (sug) => {
    setArtifact((prev) => ({
      ...prev,
      draft: `${prev.draft}${sug.appendText}`,
    }));
    setAppliedSuggestions((prev) => [...prev, sug.id]);
    addToast(`Applied "${sug.label}"`);
  };

  const handleResetWorkspace = () => {
    setActivePrompt('');
    setStages([]);
    setActiveStage('');
    setAnswers({});
    setArtifact(null);
    setMessages([
      {
        id: 'msg-reset',
        role: 'assistant',
        text: 'Workspace cleared. Pick a starter prompt below or describe your next creative idea.',
      },
    ]);
  };

  const followUpQuestions = activePrompt ? getFollowUpQuestions(intent, activePrompt, creatorMemory) : [];
  const meta = getIntentMeta(intent);

  return (
    <div className="mx-auto max-w-7xl space-y-5">
      {/* Header + Dynamic Workflow Stepper */}
      <div className="studio-panel flex flex-col justify-between gap-4 rounded-2xl px-5 py-4 lg:flex-row lg:items-center">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-xl font-bold text-[#F7F5FF]">Adaptive AI Workspace</h1>
            {activePrompt && (
              <span className={`rounded-md bg-gradient-to-r ${meta.accent} px-2.5 py-0.5 text-xs font-semibold text-white`}>
                {meta.label}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs text-[#B8A7FF]/80">
            {activePrompt ? meta.summary : 'Select an example prompt or enter your own goal to adapt the studio.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {stages.length > 0 && (
            <nav aria-label="Adaptive workflow stages" className="flex flex-wrap items-center gap-1.5">
              {stages.map((stage, idx) => {
                const isActive = activeStage === stage;
                const isDone = stages.indexOf(activeStage) > idx;
                return (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => setActiveStage(stage)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#7657FF] text-white shadow-[0_0_16px_rgba(118,87,255,0.45)]'
                        : isDone
                          ? 'border border-[#54D6FF]/35 bg-[#11102B]/85 text-[#54D6FF]'
                          : 'border border-[#B8A7FF]/18 bg-[#11102B]/85 text-[#B8A7FF] hover:text-[#F7F5FF]'
                    }`}
                  >
                    {isDone && <Check className="h-3 w-3" aria-hidden="true" />}
                    <span>
                      {idx + 1}. {stage}
                    </span>
                  </button>
                );
              })}
            </nav>
          )}
          {activePrompt && (
            <button
              type="button"
              onClick={handleResetWorkspace}
              title="Reset workspace"
              className="inline-flex items-center gap-1 rounded-xl border border-[#B8A7FF]/20 bg-[#11102B]/85 px-3 py-1.5 text-xs font-medium text-[#B8A7FF] hover:text-[#F7F5FF]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              New
            </button>
          )}
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left Column: Conversational Assistant */}
        <section
          aria-label="AI Creative Assistant Chat"
          className="studio-panel flex flex-col rounded-2xl lg:col-span-5"
        >
          <div className="rounded-t-2xl border-b border-[#B8A7FF]/15 bg-[#131131]/90 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#FF8A5B]" aria-hidden="true" />
              <h2 className="font-display text-sm font-bold text-[#F7F5FF]">Creative Co-Pilot</h2>
            </div>
          </div>

          {!activePrompt && (
            <div className="border-b border-[#B8A7FF]/14 bg-[#11102B]/85 p-4">
              <p className="mb-2 font-mono text-[0.7rem] font-semibold tracking-wider text-[#B8A7FF] uppercase">
                Try an adaptive request
              </p>
              <div className="flex flex-col gap-2">
                {STARTER_PROMPTS.map((starter) => (
                  <button
                    key={starter}
                    type="button"
                    onClick={() => {
                      setActivePrompt(starter);
                      setAnswers({});
                      setVariant(0);
                      setMessages((prev) => [...prev, { id: `msg-s-${Date.now()}`, role: 'user', text: starter }]);
                      runAdaptiveGeneration(starter, {}, 0);
                    }}
                    className="rounded-xl border border-[#B8A7FF]/18 bg-[#18153D] px-3 py-2 text-left text-xs text-[#F7F5FF] transition-colors hover:border-[#7657FF]"
                  >
                    “{starter}”
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages Thread */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4" style={{ maxHeight: '420px' }}>
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-[#7657FF] to-[#3D2C8D] text-white'
                      : 'border border-[#B8A7FF]/15 bg-[#11102B]/90 text-[#F7F5FF]'
                  }`}
                >
                  {msg.text.split('\n').map((line, i) => (
                    <p key={i} className={i > 0 ? 'mt-1.5' : ''}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Contextual Follow-Up Questions */}
          {followUpQuestions.length > 0 && (
            <div className="border-t border-[#B8A7FF]/14 bg-[#131131]/90 p-4">
              <p className="mb-2.5 font-mono text-[0.68rem] font-semibold tracking-wider text-[#54D6FF] uppercase">
                Tailored Follow-Up Choices ({meta.label})
              </p>
              <div className="space-y-3">
                {followUpQuestions.map((q) => (
                  <div key={q.id}>
                    <p className="text-xs font-medium text-[#B8A7FF]">{q.label}</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {q.options.map((opt) => {
                        const selected = answers[q.id] === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleSelectFollowUp(q.id, q.label, opt)}
                            className={`rounded-lg px-2.5 py-1 text-[0.72rem] font-medium transition-colors ${
                              selected
                                ? 'bg-[#7657FF] text-white'
                                : 'border border-[#B8A7FF]/20 bg-[#11102B]/85 text-[#B8A7FF] hover:border-[#54D6FF]/50 hover:text-[#F7F5FF]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Chat Input */}
          <form onSubmit={handleSendChat} className="border-t border-[#B8A7FF]/14 p-3.5">
            <div className="flex gap-2">
              <label htmlFor="workspace-chat-input" className="visually-hidden">
                Ask CreateAI or refine your project
              </label>
              <input
                id="workspace-chat-input"
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={
                  activePrompt
                    ? 'Refine direction, change tone, or start a new request...'
                    : 'Type what you want to create...'
                }
                className="flex-1 rounded-xl border border-[#B8A7FF]/20 bg-[#11102B]/90 px-3.5 py-2.5 text-sm text-[#F7F5FF] placeholder:text-[#B8A7FF]/55 focus:border-[#7657FF]"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl bg-gradient-to-r from-[#7657FF] to-[#FF5C8A] px-3.5 text-white transition-opacity hover:opacity-95"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </section>

        {/* Right Column: Dynamic Content Panel */}
        <section aria-label="Dynamic Content Output" className="lg:col-span-7">
          <WorkspaceContentPanel
            artifact={artifact}
            setArtifact={setArtifact}
            activeStage={activeStage}
            intent={intent}
            isGenerating={isGenerating}
            onSaveToLibrary={handleSaveToLibrary}
            onRegenerate={handleRegenerate}
            onAddCalendarSuggestion={handleAddCalendarSuggestion}
            onPivotToWriting={handlePivotToWriting}
            onApplySuggestion={handleApplySuggestion}
            appliedSuggestions={appliedSuggestions}
          />
        </section>
      </div>
    </div>
  );
}
