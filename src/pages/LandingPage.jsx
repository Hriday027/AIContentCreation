import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  Calendar,
  Compass,
  Film,
  Layers,
  MessageSquareText,
  PenTool,
  Play,
  Search,
  Send,
  Sparkles,
  Wand2,
} from 'lucide-react';
import Logo from '../components/Logo';
import FlowText from '../components/FlowText';
import ModalDialog from '../components/ModalDialog';
import { useApp } from '../context/AppContext';

const FLOATING_PARTICLES = [
  { top: '14%', left: '12%', size: 'h-1 w-1', color: 'bg-[#B8A7FF]', motion: 'particle-float-a', twinkle: true },
  { top: '24%', left: '38%', size: 'h-1.5 w-1.5', color: 'bg-[#54D6FF]', motion: 'particle-float-b', twinkle: false },
  { top: '18%', left: '72%', size: 'h-1 w-1', color: 'bg-[#B8A7FF]', motion: 'particle-float-a', twinkle: true },
  { top: '36%', left: '88%', size: 'h-1 w-1', color: 'bg-[#54D6FF]', motion: 'particle-float-b', twinkle: true },
  { top: '48%', left: '22%', size: 'h-1.5 w-1.5', color: 'bg-[#FF5C8A]', motion: 'particle-float-a', twinkle: false },
  { top: '58%', left: '54%', size: 'h-1 w-1', color: 'bg-[#B8A7FF]', motion: 'particle-float-b', twinkle: true },
  { top: '66%', left: '14%', size: 'h-1 w-1', color: 'bg-[#FF5C8A]', motion: 'particle-float-a', twinkle: true },
  { top: '72%', left: '82%', size: 'h-1.5 w-1.5', color: 'bg-[#54D6FF]', motion: 'particle-float-b', twinkle: false },
  { top: '82%', left: '34%', size: 'h-1 w-1', color: 'bg-[#B8A7FF]', motion: 'particle-float-a', twinkle: false },
  { top: '88%', left: '66%', size: 'h-1 w-1', color: 'bg-[#B8A7FF]', motion: 'particle-float-b', twinkle: true },
  { top: '29%', left: '58%', size: 'h-1 w-1', color: 'bg-[#54D6FF]', motion: 'particle-float-a', twinkle: false },
  { top: '44%', left: '76%', size: 'h-1.5 w-1.5', color: 'bg-[#B8A7FF]', motion: 'particle-float-b', twinkle: true },
];

const HERO_MODES = [
  {
    id: 'research',
    label: 'Research Brief',
    prompt: 'I want to research AI trends for Instagram.',
    stages: ['Research', 'Insights', 'Content Ideas', 'Save to Library'],
    accent: 'from-[#54D6FF] to-[#7657FF]',
    previewTitle: '3 High-Retention AI Storytelling Angles',
    previewNote: 'Backed by 4 trend signals • Tailored for Gen-Z Creators',
  },
  {
    id: 'video',
    label: 'Video Studio',
    prompt: 'I want to create a comedy video about college life.',
    stages: ['Idea', 'Storyboard', 'Characters', 'Video Generation', 'Voiceover'],
    accent: 'from-[#FF5C8A] to-[#FF8A5B]',
    previewTitle: 'Campus Chaos — 11:58 PM Group Project',
    previewNote: 'Pulled Rohan & Maya from Creator Memory • 4-Scene Storyboard',
  },
  {
    id: 'writing',
    label: 'Editorial Writing',
    prompt: 'Write a blog about the future of AI.',
    stages: ['Topic', 'Outline', 'Draft', 'Editing', 'Final Content'],
    accent: 'from-[#7657FF] to-[#B8A7FF]',
    previewTitle: 'From Prompts to Creative Memory',
    previewNote: '1,100-word editorial essay • Tone: Thoughtful & Crisp',
  },
];

function RevealBlock({ children, className = '', delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`sunset-reveal ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();
  const { userProfile, setWorkspaceSeed, addToast } = useApp();
  const shouldReduceMotion = useReducedMotion();

  const [activeHeroMode, setActiveHeroMode] = useState(0);
  const [signInOpen, setSignInOpen] = useState(false);
  const [email, setEmail] = useState('aarav@createai.studio');

  const { scrollYProgress } = useScroll();
  const indigoOpacity = useTransform(scrollYProgress, [0, 0.25, 0.55], [0.9, 0.45, 0.15]);
  const violetGlowOpacity = useTransform(scrollYProgress, [0.1, 0.4, 0.75], [0.2, 0.75, 0.3]);
  const coralSunsetOpacity = useTransform(scrollYProgress, [0.35, 0.68, 1], [0.08, 0.58, 0.72]);
  const cyanGlowY = useTransform(scrollYProgress, [0, 1], ['0%', '-16%']);
  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const launchWorkspaceWith = (promptText) => {
    setWorkspaceSeed({ prompt: promptText, autoRun: true, ts: Date.now() });
    navigate('/app/workspace');
  };

  const handleDemoSignIn = (e) => {
    e.preventDefault();
    setSignInOpen(false);
    addToast(`Signed in as ${userProfile.name}`);
    navigate('/app');
  };

  const currentMode = HERO_MODES[activeHeroMode];

  return (
    <div className="landing-typography relative min-h-screen bg-[#11102B] text-[#F7F5FF]">
      <a href="#main-content" className="skip-link visually-hidden focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#7657FF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white">
        Skip to main content
      </a>

      {/* Sunset Scroll Dynamic Atmospheric Backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <motion.div
          style={shouldReduceMotion ? undefined : { opacity: indigoOpacity }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_85%_65%_at_50%_-10%,rgba(118,87,255,0.34),transparent_70%)]"
        />
        <motion.div
          style={shouldReduceMotion ? undefined : { opacity: violetGlowOpacity }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_80%_45%,rgba(61,44,141,0.55),transparent_70%)]"
        />
        <motion.div
          style={shouldReduceMotion ? undefined : { opacity: coralSunsetOpacity }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_85%_65%_at_25%_85%,rgba(255,92,138,0.24),transparent_62%),radial-gradient(ellipse_70%_55%_at_85%_90%,rgba(255,138,91,0.22),transparent_60%)]"
        />
        <motion.div
          style={shouldReduceMotion ? undefined : { y: cyanGlowY }}
          className="ambient-orb absolute -top-24 right-[10%] h-[28rem] w-[28rem] rounded-full bg-[#54D6FF]/12 blur-[110px]"
        />
        <div className="ambient-orb-delayed absolute top-[38%] -left-24 h-[26rem] w-[26rem] rounded-full bg-[#FF5C8A]/12 blur-[120px]" />

        {/* Living Creative Atmosphere: moving indigo/violet/blue radial glows + lower-left coral accent */}
        <div
          className="atmosphere-drift-a absolute -top-[14%] left-[4%] h-[42rem] w-[48rem]"
          style={{
            background:
              'radial-gradient(ellipse at 45% 45%, rgba(118, 87, 255, 0.22) 0%, rgba(61, 44, 141, 0.16) 42%, transparent 72%)',
          }}
        />
        <div
          className="atmosphere-drift-b absolute top-[6%] right-[2%] h-[40rem] w-[44rem]"
          style={{
            background:
              'radial-gradient(ellipse at 55% 45%, rgba(45, 76, 210, 0.2) 0%, rgba(84, 214, 255, 0.1) 38%, transparent 72%)',
          }}
        />
        <div
          className="atmosphere-coral-drift absolute bottom-[4%] -left-[6%] h-[30rem] w-[34rem]"
          style={{
            background:
              'radial-gradient(circle at 42% 58%, rgba(255, 92, 138, 0.14) 0%, rgba(255, 138, 91, 0.06) 36%, transparent 70%)',
          }}
        />

        {/* Sparse Floating Particles */}
        {FLOATING_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            style={{ top: p.top, left: p.left }}
            className={`absolute rounded-full opacity-60 ${p.size} ${p.color} ${p.motion}`}
          >
            <span className={`block h-full w-full rounded-full ${p.twinkle ? 'particle-twinkle' : ''}`} />
          </span>
        ))}
      </div>

      {/* Scroll Journey Indicator */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressScaleX, transformOrigin: '0% 50%' }}
          className="fixed top-0 right-0 left-0 z-50 h-[3px] bg-gradient-to-r from-[#54D6FF] via-[#7657FF] via-[#FF5C8A] to-[#FF8A5B]"
        />
      )}

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#B8A7FF]/12 bg-[#11102B]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link to="/" aria-label="CreateAI Home" className="rounded-lg">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            <a href="#product" className="text-sm font-medium text-[#B8A7FF] transition-colors hover:text-[#F7F5FF]">
              Product
            </a>
            <a href="#features" className="text-sm font-medium text-[#B8A7FF] transition-colors hover:text-[#F7F5FF]">
              Features
            </a>
            <a href="#discover-section" className="text-sm font-medium text-[#B8A7FF] transition-colors hover:text-[#F7F5FF]">
              Discover
            </a>
            <a href="#about" className="text-sm font-medium text-[#B8A7FF] transition-colors hover:text-[#F7F5FF]">
              About
            </a>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setSignInOpen(true)}
              className="rounded-xl border border-[#B8A7FF]/25 bg-white/5 px-3.5 py-2 text-sm font-medium text-[#F7F5FF] transition-colors hover:border-[#B8A7FF]/50 hover:bg-white/10"
            >
              Sign In
            </button>
            <Link
              to="/app"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7657FF] via-[#FF5C8A] to-[#FF8A5B] px-4 py-2 text-sm font-semibold text-white shadow-[0_0_24px_rgba(118,87,255,0.4)] transition-transform hover:scale-[1.02]"
            >
              Get Started
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" className="relative z-10">
        {/* 1. HERO SECTION */}
        <section id="product" className="relative flex min-h-[calc(100dvh-4.5rem)] items-center overflow-hidden py-14 sm:py-20">
          {/* Abstract Geometric + Flowing SVG Background */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 640"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
            fill="none"
          >
            <defs>
              <linearGradient id="hero-wave-1" x1="0" y1="0" x2="1200" y2="640" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#54D6FF" stopOpacity="0.55" />
                <stop offset="48%" stopColor="#7657FF" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#FF8A5B" stopOpacity="0.55" />
              </linearGradient>
              <linearGradient id="hero-wave-2" x1="1200" y1="0" x2="0" y2="640" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FF5C8A" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#3D2C8D" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="pulse-grad-1" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#54D6FF" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#B8A7FF" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FF8A5B" stopOpacity="0.85" />
              </linearGradient>
              <linearGradient id="pulse-grad-2" x1="1200" y1="0" x2="0" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FF5C8A" stopOpacity="0.8" />
                <stop offset="55%" stopColor="#7657FF" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#54D6FF" stopOpacity="0.75" />
              </linearGradient>
            </defs>
            <path
              d="M-60 440C180 310 380 510 640 330C900 150 1050 280 1280 120"
              stroke="url(#hero-wave-1)"
              strokeWidth="2"
              className="flow-line"
            />
            <path
              d="M-60 440C180 310 380 510 640 330C900 150 1050 280 1280 120"
              stroke="url(#pulse-grad-1)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeOpacity="0.32"
              className="flow-pulse-1"
            />
            <path
              d="M-80 520C220 420 480 200 760 360C980 485 1120 260 1280 290"
              stroke="url(#hero-wave-2)"
              strokeWidth="1.5"
              className="flow-line"
            />
            <path
              d="M-80 520C220 420 480 200 760 360C980 485 1120 260 1280 290"
              stroke="url(#pulse-grad-2)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeOpacity="0.28"
              className="flow-pulse-2"
            />
          </svg>

          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="relative lg:col-span-7">
              {/* Soft ambient light behind hero headline */}
              <div
                aria-hidden="true"
                className="hero-aura-breathe pointer-events-none absolute -top-12 -left-10 -z-10 h-80 w-[34rem] max-w-full"
                style={{
                  background:
                    'radial-gradient(ellipse at 42% 48%, rgba(118, 87, 255, 0.2) 0%, rgba(61, 44, 141, 0.12) 45%, transparent 72%)',
                }}
              />
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B8A7FF]/25 bg-[#1B1842]/80 px-3.5 py-1.5 text-xs font-medium text-[#B8A7FF] backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#FF8A5B]" aria-hidden="true" />
                <span>Your ideas deserve to become something extraordinary</span>
              </div>

              <FlowText
                as="h1"
                text="From a simple idea to something extraordinary."
                className="font-display text-4xl leading-[1.06] font-extrabold tracking-tight sm:text-6xl lg:text-[4.15rem]"
              />

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B8A7FF]/90 sm:text-lg">
                Your adaptive AI creative assistant for researching, planning, creating and publishing content — all in
                one workspace.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/app/workspace"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#7657FF] via-[#FF5C8A] to-[#FF8A5B] px-6 py-3.5 text-base font-semibold text-white shadow-[0_12px_36px_rgba(118,87,255,0.45)] transition-transform hover:scale-[1.02]"
                >
                  Start Creating
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/app"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#B8A7FF]/25 bg-white/5 px-6 py-3.5 text-base font-semibold text-[#F7F5FF] backdrop-blur-md transition-colors hover:border-[#54D6FF]/60 hover:bg-white/10"
                >
                  Explore the Workspace
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#B8A7FF]/75 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#54D6FF]" />
                  Adaptive Workflows
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#FF5C8A]" />
                  Creator Memory Continuity
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#FF8A5B]" />
                  Research to Publishing
                </span>
              </div>
            </div>

            {/* Interactive Adaptive Workspace Preview Card */}
            <div className="relative lg:col-span-5">
              {/* Soft ambient light behind Live Adaptive Flow preview */}
              <div
                aria-hidden="true"
                className="hero-aura-breathe pointer-events-none absolute -inset-8 -z-10"
                style={{
                  background:
                    'radial-gradient(circle at 52% 48%, rgba(84, 214, 255, 0.16) 0%, rgba(118, 87, 255, 0.2) 42%, transparent 72%)',
                }}
              />
              <div className="gradient-border-card rounded-3xl p-5 shadow-[0_24px_70px_rgba(7,6,20,0.65)] backdrop-blur-xl sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-[#B8A7FF]/12 pb-3.5">
                  <span className="text-xs font-semibold tracking-wider text-[#B8A7FF] uppercase">
                    Live Adaptive Flow
                  </span>
                  <div className="flex gap-1.5" role="tablist" aria-label="Workspace mode preview">
                    {HERO_MODES.map((mode, idx) => (
                      <button
                        key={mode.id}
                        type="button"
                        role="tab"
                        aria-selected={activeHeroMode === idx}
                        onClick={() => setActiveHeroMode(idx)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                          activeHeroMode === idx
                            ? 'bg-[#7657FF] text-white'
                            : 'bg-white/5 text-[#B8A7FF] hover:bg-white/10'
                        }`}
                      >
                        {mode.label.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 space-y-4">
                  <div className="rounded-2xl border border-[#B8A7FF]/15 bg-[#11102B]/80 p-3.5">
                    <p className="text-[0.7rem] font-medium text-[#54D6FF] uppercase">Creator Prompt</p>
                    <p className="mt-1 text-sm font-medium text-[#F7F5FF]">“{currentMode.prompt}”</p>
                  </div>

                  <div>
                    <p className="mb-2 text-[0.7rem] font-medium text-[#B8A7FF]/80 uppercase">
                      Workflow Adapts Automatically
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {currentMode.stages.map((stage, sIdx) => (
                        <span
                          key={stage}
                          className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                            sIdx === 0
                              ? `bg-gradient-to-r ${currentMode.accent} text-white`
                              : 'border border-[#B8A7FF]/15 bg-white/5 text-[#B8A7FF]'
                          }`}
                        >
                          {sIdx + 1}. {stage}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={`rounded-2xl bg-gradient-to-br ${currentMode.accent} p-[1px]`}>
                    <div className="rounded-[15px] bg-[#151336]/95 p-4">
                      <p className="font-display text-base font-bold text-[#F7F5FF]">{currentMode.previewTitle}</p>
                      <p className="mt-1 text-xs text-[#B8A7FF]/85">{currentMode.previewNote}</p>
                      <button
                        type="button"
                        onClick={() => launchWorkspaceWith(currentMode.prompt)}
                        className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#54D6FF] hover:underline"
                      >
                        Try this prompt in Workspace
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. DISCOVER SECTION */}
        <section id="discover-section" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-semibold tracking-widest text-[#54D6FF] uppercase">01 — Discover</span>
                <FlowText
                  as="h2"
                  variant="cyan"
                  text="Explore ideas and rising trends before the crowd."
                  className="mt-2 font-display text-3xl font-bold sm:text-5xl"
                />
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#B8A7FF]/85 sm:text-base">
                Spot emerging formats across Technology, Comedy, Education, Lifestyle, and Entertainment—then launch any
                spark straight into your workspace.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                {
                  category: 'Technology',
                  title: 'AI Agents vs. Traditional Automations',
                  metric: '+240% search surge',
                  gradient: 'from-[#11102B] via-[#3D2C8D]/70 to-[#54D6FF]/25',
                  tagColor: 'text-[#54D6FF]',
                },
                {
                  category: 'Comedy',
                  title: '5 Stages of 11:58 PM Group Projects',
                  metric: 'Trending Format #4',
                  gradient: 'from-[#11102B] via-[#3D2C8D]/60 to-[#FF5C8A]/30',
                  tagColor: 'text-[#FF5C8A]',
                },
                {
                  category: 'Education',
                  title: '30-Day Content System in 20 Minutes',
                  metric: '+180% audience saves',
                  gradient: 'from-[#11102B] via-[#3D2C8D]/65 to-[#FF8A5B]/28',
                  tagColor: 'text-[#FF8A5B]',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className={`group rounded-3xl border border-[#B8A7FF]/15 bg-gradient-to-br ${item.gradient} p-6 transition-transform duration-300 hover:-translate-y-1`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className={item.tagColor}>{item.category}</span>
                    <span className="rounded-full bg-white/8 px-2.5 py-1 text-[#F7F5FF]/90">{item.metric}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#F7F5FF]">{item.title}</h3>
                  <button
                    type="button"
                    onClick={() => launchWorkspaceWith(`Explore and develop an idea about: ${item.title}`)}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B8A7FF] transition-colors group-hover:text-[#F7F5FF]"
                  >
                    <Compass className="h-4 w-4 text-[#54D6FF]" aria-hidden="true" />
                    Open in Workspace
                  </button>
                </div>
              ))}
            </div>
          </RevealBlock>
        </section>

        {/* 3. RESEARCH SECTION */}
        <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="text-xs font-semibold tracking-widest text-[#B8A7FF] uppercase">02 — Research</span>
                <FlowText
                  as="h2"
                  text="Turn raw curiosity into structured creative insights."
                  className="mt-2 font-display text-3xl font-bold sm:text-5xl"
                />
                <p className="mt-4 text-base leading-relaxed text-[#B8A7FF]/85">
                  Ask CreateAI to research a trend and it stays focused on research—asking about your topic, audience,
                  and depth without distracting you with unrelated video tools.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                <div className="gradient-border-card rounded-3xl p-6">
                  <Search className="h-6 w-6 text-[#54D6FF]" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-bold">Synthesized Briefs</h3>
                  <p className="mt-2 text-sm text-[#B8A7FF]/85">
                    Distills noisy trends into clear findings, audience hooks, and mock source cards ready for drafting.
                  </p>
                </div>
                <div className="gradient-border-card rounded-3xl p-6">
                  <Layers className="h-6 w-6 text-[#FF8A5B]" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-bold">Content Angle Matrix</h3>
                  <p className="mt-2 text-sm text-[#B8A7FF]/85">
                    Generates tailored angles for carousels, essays, and shorts so every insight ships faster.
                  </p>
                </div>
              </div>
            </div>
          </RevealBlock>
        </section>

        {/* 4. PLAN SECTION */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="rounded-[2rem] border border-[#B8A7FF]/18 bg-gradient-to-r from-[#191645]/90 via-[#3D2C8D]/45 to-[#191645]/90 p-8 sm:p-12">
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <span className="text-xs font-semibold tracking-widest text-[#FF8A5B] uppercase">03 — Plan</span>
                  <FlowText
                    as="h2"
                    variant="sunset"
                    text="Build content strategies that never run dry."
                    className="mt-2 font-display text-3xl font-bold sm:text-4xl"
                  />
                  <p className="mt-4 text-base text-[#B8A7FF]/90">
                    Define channel pillars, cadence, and audience personas in minutes, then push suggested posts straight
                    into your monthly and weekly Content Calendar.
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-3 lg:col-span-6">
                  {[
                    { day: 'Mon', title: 'Deep Tech Essay', platform: 'YouTube', color: 'border-[#7657FF]/45 bg-[#7657FF]/15' },
                    { day: 'Wed', title: '60s Workflow Lab', platform: 'Instagram', color: 'border-[#FF5C8A]/45 bg-[#FF5C8A]/15' },
                    { day: 'Fri', title: 'Founder Breakdown', platform: 'LinkedIn', color: 'border-[#54D6FF]/45 bg-[#54D6FF]/15' },
                  ].map((slot) => (
                    <div key={slot.day} className={`rounded-2xl border ${slot.color} p-4`}>
                      <span className="text-xs font-semibold text-[#F7F5FF]/80">{slot.day}</span>
                      <p className="mt-2 font-display text-sm font-bold text-[#F7F5FF]">{slot.title}</p>
                      <span className="mt-3 inline-block rounded-md bg-black/25 px-2 py-0.5 text-[0.7rem] text-[#B8A7FF]">
                        {slot.platform}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealBlock>
        </section>

        {/* 5. CREATE SECTION */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="text-center">
              <span className="text-xs font-semibold tracking-widest text-[#FF5C8A] uppercase">04 — Create</span>
              <FlowText
                as="h2"
                text="Write, visualize, storyboard, and voice—under one roof."
                className="mx-auto mt-2 max-w-3xl font-display text-3xl font-bold sm:text-5xl"
              />
              <p className="mx-auto mt-4 max-w-2xl text-base text-[#B8A7FF]/85">
                Whether you are drafting a long-form blog, directing a college comedy sketch, or designing carousel
                frames, the workspace morphs to match your medium.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: PenTool,
                  title: 'Writing & Scripts',
                  desc: 'Editable outlines, essays, and dialogue beats matched to your voice.',
                  accent: 'from-[#7657FF] to-[#B8A7FF]',
                },
                {
                  icon: Sparkles,
                  title: 'Visual Concepts',
                  desc: 'Art direction boards and demo visual keyframes for thumbnails & reels.',
                  accent: 'from-[#54D6FF] to-[#7657FF]',
                },
                {
                  icon: Film,
                  title: 'Video Storyboards',
                  desc: 'Scene-by-scene visual cards, timing cues, and demo preview frames.',
                  accent: 'from-[#FF5C8A] to-[#FF8A5B]',
                },
                {
                  icon: Play,
                  title: 'Voiceover & Audio',
                  desc: 'Pacing notes, sound cues, and platform-ready caption tracks.',
                  accent: 'from-[#FF8A5B] to-[#3D2C8D]',
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.title} className="gradient-border-card rounded-3xl p-6">
                    <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${card.accent}`}>
                      <Icon className="h-5 w-5 text-white" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#F7F5FF]">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B8A7FF]/80">{card.desc}</p>
                  </div>
                );
              })}
            </div>
          </RevealBlock>
        </section>

        {/* 6 & 7. REFINE + PUBLISH */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-3xl border border-[#B8A7FF]/18 bg-gradient-to-br from-[#3D2C8D]/45 via-[#1B1842] to-[#11102B] p-8">
                <span className="text-xs font-semibold tracking-widest text-[#54D6FF] uppercase">05 — Refine</span>
                <FlowText
                  as="h2"
                  variant="cyan"
                  text="Polish every hook with one-click AI feedback."
                  className="mt-2 font-display text-2xl font-bold sm:text-3xl"
                />
                <p className="mt-3 text-sm leading-relaxed text-[#B8A7FF]/85">
                  Edit directly inside the workspace, jump back to earlier workflow stages, or apply targeted tone and
                  hook refinements without losing your structure.
                </p>
                <div className="mt-6 rounded-2xl border border-[#54D6FF]/25 bg-[#11102B]/80 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#54D6FF]">
                    <Wand2 className="h-4 w-4" aria-hidden="true" />
                    AI Suggestion Applied
                  </div>
                  <p className="mt-2 text-sm text-[#F7F5FF]">
                    “Sharpened opening hook for higher 3-second retention and aligned closing CTA.”
                  </p>
                </div>
              </div>

              <div className="rounded-3xl border border-[#B8A7FF]/18 bg-gradient-to-br from-[#FF5C8A]/20 via-[#1B1842] to-[#FF8A5B]/20 p-8">
                <span className="text-xs font-semibold tracking-widest text-[#FF8A5B] uppercase">06 — Publish</span>
                <FlowText
                  as="h2"
                  variant="sunset"
                  text="Ship seamlessly to YouTube, Instagram & LinkedIn."
                  className="mt-2 font-display text-2xl font-bold sm:text-3xl"
                />
                <p className="mt-3 text-sm leading-relaxed text-[#B8A7FF]/85">
                  Track drafts, scheduled drops, and published hits in one visual calendar—complete with platform tags
                  and quick-edit drawers.
                </p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {[
                    { label: 'YouTube', badge: 'Draft -> Scheduled' },
                    { label: 'Instagram', badge: 'Reels & Carousels' },
                    { label: 'LinkedIn', badge: 'Editorial Threads' },
                  ].map((plat) => (
                    <div
                      key={plat.label}
                      className="flex items-center gap-2 rounded-xl border border-white/12 bg-[#11102B]/75 px-3.5 py-2 text-xs"
                    >
                      <Send className="h-3.5 w-3.5 text-[#FF8A5B]" aria-hidden="true" />
                      <span className="font-semibold text-[#F7F5FF]">{plat.label}</span>
                      <span className="text-[#B8A7FF]/75">{plat.badge}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealBlock>
        </section>

        {/* 8. CREATOR MEMORY SECTION */}
        <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="gradient-border-card rounded-[2rem] p-8 sm:p-12">
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <span className="text-xs font-semibold tracking-widest text-[#B8A7FF] uppercase">
                    07 — Creator Memory
                  </span>
                  <FlowText
                    as="h2"
                    text="Characters, styles, and series continuity—always remembered."
                    className="mt-2 font-display text-3xl font-bold sm:text-4xl"
                  />
                  <p className="mt-4 text-base leading-relaxed text-[#B8A7FF]/85">
                    Stop re-explaining your cast and creative voice. CreateAI keeps your recurring characters, visual
                    references, and ongoing series context ready whenever you start a new project.
                  </p>
                  <div className="mt-6 flex items-center gap-3 text-sm text-[#54D6FF]">
                    <Brain className="h-5 w-5" aria-hidden="true" />
                    <span>Active Series Memory: Campus Chaos (12 Episodes)</span>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                  <div className="rounded-2xl border border-[#7657FF]/35 bg-[#151238] p-5">
                    <div className="inline-flex rounded-lg bg-gradient-to-r from-[#7657FF] to-[#54D6FF] px-2.5 py-1 text-xs font-semibold text-white">
                      Lead Character
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold">Rohan “Deadline” Verma</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#B8A7FF]/85">
                      Starts every assignment at 11:42 PM with oversized hoodie, crooked glasses, and pure optimism.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#FF5C8A]/35 bg-[#151238] p-5">
                    <div className="inline-flex rounded-lg bg-gradient-to-r from-[#FF5C8A] to-[#FF8A5B] px-2.5 py-1 text-xs font-semibold text-white">
                      Co-Star
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold">Maya Chen</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#B8A7FF]/85">
                      Color-coded Gantt charts, deadpan wit, and three backup hotspots ready before finals week.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>
        </section>

        {/* 9. FINAL CTA */}
        <section className="mx-auto max-w-5xl px-4 py-24 text-center sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="rounded-[2.25rem] border border-[#FF8A5B]/30 bg-gradient-to-br from-[#3D2C8D]/65 via-[#191645]/95 to-[#FF5C8A]/25 px-6 py-14 shadow-[0_28px_90px_rgba(17,16,43,0.85)] sm:px-12 sm:py-20">
              <FlowText
                as="h2"
                variant="sunset"
                text="Your next idea starts here."
                className="font-display text-4xl font-extrabold sm:text-6xl"
              />
              <p className="mx-auto mt-5 max-w-2xl text-base text-[#B8A7FF]/90 sm:text-lg">
                Step inside an intelligent creative studio built to research, plan, write, visualize, and grow with you.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Link
                  to="/app/workspace"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#7657FF] via-[#FF5C8A] to-[#FF8A5B] px-7 py-3.5 text-base font-semibold text-white shadow-[0_12px_36px_rgba(255,92,138,0.35)] transition-transform hover:scale-[1.02]"
                >
                  Start Creating
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/app"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#B8A7FF]/30 bg-white/5 px-7 py-3.5 text-base font-semibold text-[#F7F5FF] transition-colors hover:bg-white/10"
                >
                  Open Creator Dashboard
                </Link>
              </div>
            </div>
          </RevealBlock>
        </section>
      </main>

      <footer className="relative z-10 border-t border-[#B8A7FF]/12 bg-[#0D0C22]/85 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <Logo size="sm" showTagline />
          <p className="text-xs text-[#B8A7FF]/70">
            CreateAI GenAI Major Project Prototype • Interactive Frontend Studio
          </p>
          <div className="flex items-center gap-5 text-xs text-[#B8A7FF]/80">
            <Link to="/app" className="hover:text-[#F7F5FF]">
              Dashboard
            </Link>
            <Link to="/app/workspace" className="hover:text-[#F7F5FF]">
              AI Workspace
            </Link>
            <Link to="/app/discover" className="hover:text-[#F7F5FF]">
              Discover
            </Link>
          </div>
        </div>
      </footer>

      {/* Sign In Demo Modal */}
      <ModalDialog
        open={signInOpen}
        onClose={() => setSignInOpen(false)}
        title="Sign in to CreateAI"
        subtitle="Continue with your demo creator profile and saved local workspace."
        maxWidth="max-w-md"
      >
        <form onSubmit={handleDemoSignIn} className="space-y-4">
          <div>
            <label htmlFor="signin-email" className="block text-sm font-medium text-[#F7F5FF]">
              Creator Email
            </label>
            <input
              id="signin-email"
              type="email"
              required
              autoFocus
              autocomplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#B8A7FF]/25 bg-[#11102B] px-3.5 py-2.5 text-sm text-[#F7F5FF] focus:border-[#7657FF]"
            />
          </div>
          <div className="rounded-xl border border-[#7657FF]/30 bg-[#7657FF]/10 p-3 text-xs text-[#B8A7FF]">
            Demo prototype mode: signing in opens your persisted workspace for <strong className="text-[#F7F5FF]">{userProfile.name}</strong>.
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setSignInOpen(false)}
              className="rounded-xl border border-[#B8A7FF]/20 px-4 py-2 text-sm font-medium text-[#B8A7FF] hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-[#7657FF] to-[#FF5C8A] px-5 py-2 text-sm font-semibold text-white"
            >
              Enter Studio
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
}
