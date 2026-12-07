export const WORKFLOW_STAGES = {
  research: ['Research', 'Insights', 'Content Ideas', 'Save to Library'],
  video: ['Idea', 'Storyboard', 'Characters', 'Video Generation', 'Voiceover', 'Review'],
  writing: ['Topic', 'Outline', 'Draft', 'Editing', 'Final Content'],
  planning: ['Idea Exploration', 'Planning', 'Content Calendar', 'Review'],
  image: ['Concept', 'Visual Direction', 'Demo Previews', 'Save to Library'],
  social: ['Research', 'Planning', 'Writing', 'Publishing'],
};

export function detectIntent(prompt = '') {
  const text = prompt.toLowerCase();
  if (/(research|trend|trends|insights|study|market|analyz|discover)/.test(text)) {
    return 'research';
  }
  if (/(video|comedy|skit|film|reel|short|storyboard|shoot|cinema)/.test(text)) {
    return 'video';
  }
  if (/(plan|channel|strategy|calendar|roadmap|schedule|pillars|launch)/.test(text)) {
    return 'planning';
  }
  if (/(image|thumbnail|poster|moodboard|illustration|visual|photo|art)/.test(text)) {
    return 'image';
  }
  if (/(social|instagram|linkedin|carousel|caption|hook)/.test(text) && !/(research|trend)/.test(text)) {
    return 'social';
  }
  if (/(write|blog|article|essay|script|newsletter|copy|post)/.test(text)) {
    return 'writing';
  }
  return 'research';
}

export function getIntentMeta(intent) {
  const map = {
    research: {
      label: 'Research Brief',
      panelType: 'research',
      libraryType: 'Research',
      accent: 'from-[#54D6FF] to-[#7657FF]',
      summary: 'Synthesizing trends, audience questions, and source angles.',
    },
    video: {
      label: 'Video & Storyboard Studio',
      panelType: 'media',
      libraryType: 'Videos',
      accent: 'from-[#7657FF] to-[#FF5C8A]',
      summary: 'Adapting characters, scene beats, demo previews, and voiceover.',
    },
    writing: {
      label: 'Editorial & Script Studio',
      panelType: 'writing',
      libraryType: 'Scripts',
      accent: 'from-[#7657FF] to-[#B8A7FF]',
      summary: 'Structuring outline, voice-matched draft, and clarity edits.',
    },
    planning: {
      label: 'Content Strategy Planner',
      panelType: 'planning',
      libraryType: 'Content Plans',
      accent: 'from-[#3D2C8D] to-[#FF8A5B]',
      summary: 'Mapping audience pillars, cadence, and publishable calendar slots.',
    },
    image: {
      label: 'Visual Concept Studio',
      panelType: 'media',
      libraryType: 'Images',
      accent: 'from-[#54D6FF] to-[#FF8A5B]',
      summary: 'Composing art direction frames and demo visual placeholders.',
    },
    social: {
      label: 'Social Content Studio',
      panelType: 'writing',
      libraryType: 'Social Posts',
      accent: 'from-[#FF5C8A] to-[#7657FF]',
      summary: 'Crafting platform-native hooks, copy, and publishing cues.',
    },
  };
  return map[intent] || map.research;
}

export function getFollowUpQuestions(intent, prompt = '', creatorMemory) {
  const savedNames = creatorMemory?.characters?.map((c) => c.name.split(' ')[0]).join(' & ') || 'Rohan & Maya';
  switch (intent) {
    case 'research':
      return [
        {
          id: 'topic',
          label: 'Topic Focus',
          question: 'Which specific sub-angle should I prioritize first?',
          options: ['AI Creator Workflows', 'Viral Short-Form Hooks', 'Audience Trust & Authenticity'],
        },
        {
          id: 'audience',
          label: 'Target Audience',
          question: 'Who are we tailoring these insights for?',
          options: ['Gen-Z & Solo Creators', 'Tech Founders & Designers', 'Students & Early Builders'],
        },
        {
          id: 'depth',
          label: 'Research Depth',
          question: 'How deep should this research brief go?',
          options: ['Quick Trend Pulse', 'Deep Analytical Brief', 'Content Angle Matrix'],
        },
      ];
    case 'video':
      return [
        {
          id: 'characters',
          label: 'Characters',
          question: `Should we pull characters from Creator Memory (${savedNames}) or invent a new cast?`,
          options: [`Use ${savedNames} (Creator Memory)`, 'New College Duo', 'Solo Narrator + Visual Cutaways'],
        },
        {
          id: 'duration',
          label: 'Duration',
          question: 'What target runtime fits this story best?',
          options: ['45s Vertical Short', '60s Comedy Reel', '3-min Narrative Sketch'],
        },
        {
          id: 'visualStyle',
          label: 'Visual Style',
          question: 'Which visual aesthetic should guide the storyboard?',
          options: ['Warm Cinematic Comedy', 'Stylized 2D Motion', 'Fast-Cut POV Vlog'],
        },
      ];
    case 'writing':
      return [
        {
          id: 'tone',
          label: 'Tone',
          question: 'What voice should this piece carry?',
          options: ['Editorial & Thoughtful', 'Witty & Conversational', 'Crisp & Actionable'],
        },
        {
          id: 'format',
          label: 'Format',
          question: 'Which written format are we crafting?',
          options: ['Long-Form Blog Essay', 'YouTube Narration Script', 'LinkedIn Narrative Thread'],
        },
        {
          id: 'audience',
          label: 'Target Audience',
          question: 'Who is reading or listening?',
          options: ['Curious Creators & Students', 'Product & Tech Leaders', 'General Tech Audience'],
        },
      ];
    case 'planning':
      return [
        {
          id: 'platform',
          label: 'Primary Platform',
          question: 'Which flagship channel are we architecting?',
          options: ['YouTube Channel', 'Instagram + Shorts', 'LinkedIn + Newsletter'],
        },
        {
          id: 'cadence',
          label: 'Publishing Cadence',
          question: 'How many pieces per week feel sustainable?',
          options: ['2x Weekly (Deep + Short)', '3x Weekly Growth Sprint', 'Daily Micro-Stories'],
        },
        {
          id: 'goal',
          label: 'Channel Goal',
          question: 'What outcome matters most in the next 30 days?',
          options: ['Build Loyal Community', 'Maximize Discovery & Reach', 'Establish Thought Leadership'],
        },
      ];
    case 'image':
      return [
        {
          id: 'style',
          label: 'Visual Direction',
          question: 'Which art direction fits this concept?',
          options: ['Sunset Indigo Editorial', 'Clean Minimalist Studio', 'Playful Retro Tech'],
        },
        {
          id: 'ratio',
          label: 'Format Ratio',
          question: 'Where will these visuals live?',
          options: ['16:9 YouTube Thumbnail', '4:5 Instagram Carousel', '9:16 Vertical Story'],
        },
      ];
    default:
      return [
        {
          id: 'platform',
          label: 'Platform',
          question: 'Which social platform are we optimizing for?',
          options: ['Instagram Carousel', 'LinkedIn Post', 'YouTube Community'],
        },
        {
          id: 'tone',
          label: 'Hook Style',
          question: 'How should the opening line grab attention?',
          options: ['Contrarian Take', 'Relatable Story', 'Data-Backed Surprise'],
        },
      ];
  }
}

export function buildAssistantReply(intent, prompt, answers, creatorMemory) {
  const answeredKeys = Object.keys(answers || {});
  const questions = getFollowUpQuestions(intent, prompt, creatorMemory);
  const nextQuestion = questions.find((q) => !answers?.[q.id]);

  if (intent === 'research') {
    const base = `I switched the workspace into **Research Mode** for "${prompt}". I mapped a 4-stage flow: Research → Insights → Content Ideas → Save to Library.`;
    if (nextQuestion) {
      return `${base}\n\nTo sharpen the brief, **${nextQuestion.question}**`;
    }
    return `${base}\n\nI’ve synthesized your ${answers.depth || 'Deep Analytical Brief'} tailored for ${answers.audience || 'Gen-Z & Solo Creators'}. Review the key insights, source cards, and content angles in the panel—you can edit any block or save it straight to your Library.`;
  }

  if (intent === 'video') {
    const memoryNote = creatorMemory?.characters?.length
      ? ` I also spotted **${creatorMemory.characters[0].name}** & **${creatorMemory.characters[1]?.name || 'Maya Chen'}** in your Creator Memory.`
      : '';
    const base = `I adapted the workspace to a **Video Production Flow** (Idea → Storyboard → Characters → Video Generation → Voiceover → Review).${memoryNote}`;
    if (nextQuestion) {
      return `${base}\n\n${nextQuestion.question}`;
    }
    return `${base}\n\nYour ${answers.duration || '60s Comedy Reel'} storyboard is ready in ${answers.visualStyle || 'Warm Cinematic Comedy'} style—complete with scene cards, character continuity, demo preview frames, and voiceover lines.`;
  }

  if (intent === 'writing') {
    const base = `I configured a focused **Writing Studio** (Topic → Outline → Draft → Editing → Final Content). No visual clutter—just structure, voice, and craft.`;
    if (nextQuestion) {
      return `${base}\n\n${nextQuestion.question}`;
    }
    return `${base}\n\nYour ${answers.format || 'Long-Form Blog Essay'} draft is live in a ${answers.tone || 'Editorial & Thoughtful'} tone for ${answers.audience || 'Curious Creators & Students'}. Edit directly in the panel or apply the AI clarity suggestions.`;
  }

  if (intent === 'planning') {
    const base = `I launched **Content Strategy Mode** (Idea Exploration → Planning → Content Calendar → Review) for "${prompt}".`;
    if (nextQuestion) {
      return `${base}\n\n${nextQuestion.question}`;
    }
    return `${base}\n\nYour ${answers.platform || 'YouTube Channel'} blueprint is built around a ${answers.cadence || '2x Weekly'} rhythm focused on **${answers.goal || 'Build Loyal Community'}**. You can push any suggested slot straight to your Content Calendar.`;
  }

  if (intent === 'image') {
    const base = `I opened **Visual Concept Mode** (Concept → Visual Direction → Demo Previews → Save to Library).`;
    if (nextQuestion) {
      return `${base}\n\n${nextQuestion.question}`;
    }
    return `${base}\n\nI prepared 3 demo art-direction frames in ${answers.style || 'Sunset Indigo Editorial'} (${answers.ratio || '16:9 YouTube Thumbnail'}).`;
  }

  const base = `I tuned the workspace for **Social Publishing** (Research → Planning → Writing → Publishing).`;
  if (nextQuestion && answeredKeys.length < 2) {
    return `${base}\n\n${nextQuestion.question}`;
  }
  return `${base}\n\nYour post variations and hook tests are ready in the editor panel.`;
}

export function buildWorkspaceArtifact(intent, prompt = '', answers = {}, creatorMemory, variant = 0) {
  const cleanPrompt = prompt.trim() || 'Adaptive AI Creative Project';
  const topicSlug = cleanPrompt.length > 52 ? `${cleanPrompt.slice(0, 52)}...` : cleanPrompt;
  const variantTag = variant > 0 ? ` (Variation ${variant + 1})` : '';

  if (intent === 'research') {
    const audience = answers.audience || 'Gen-Z & Solo Creators';
    const depth = answers.depth || 'Deep Analytical Brief';
    const focus = answers.topic || 'AI Creator Workflows';
    const altInsights = [
      [
        'Behind-the-scenes process reels earn 2.4x more saves than polished tool demos.',
        'Audiences skip generic "Top 10 AI Tools" lists in favor of single-problem walkthroughs.',
        'Pairing bold editorial text overlays with human narration lifts 3-second retention to 71%.',
      ],
      [
        'Multi-platform creators now draft once in a central brief and split into carousel + short-form beats.',
        'Viewers trust transparent "what actually broke" AI experiments far more than hype reels.',
        'Visual continuity (recurring characters or color palettes) boosts profile return visits by 38%.',
      ],
    ];
    return {
      panelType: 'research',
      title: `${focus} — ${depth}${variantTag}`,
      summary: `Research synthesis for "${topicSlug}" tailored to ${audience}. Focuses on high-retention visual storytelling, authentic creator workflows, and actionable takeaways you can turn directly into posts.`,
      insights: altInsights[variant % altInsights.length],
      trendingTopics: [
        '#AdaptiveWorkflows (+240%)',
        '#CreatorMemory (+185%)',
        '#ZeroHypeAI (+162%)',
        '#VisualStorytelling (+130%)',
      ],
      angles: [
        {
          id: 'ang-1',
          title: '3 AI Habits That Actually Save 4 Hours a Week',
          format: 'Instagram Carousel (7 Slides)',
          hook: '"Everyone talks about prompts. Nobody talks about the 15-minute research ritual before them."',
        },
        {
          id: 'ang-2',
          title: 'I Replaced 5 Separate Apps with One Adaptive Creative Brief',
          format: '60s Reel / Short',
          hook: '"Watch how one messy voice note turns into a full content calendar."',
        },
        {
          id: 'ang-3',
          title: 'Why Creator Continuity Is the Next Unfair Advantage',
          format: 'LinkedIn Post + Visual',
          hook: '"Starting from a blank prompt every Tuesday is why most creators burn out."',
        },
      ],
      sources: [
        {
          id: 'src-1',
          name: 'Creator Economy Pulse Q4 2026',
          type: 'Mock Industry Report',
          takeaway: 'Carousel + short video hybrids lead cross-platform discovery for tech educators.',
        },
        {
          id: 'src-2',
          name: 'Social Retention Benchmark Lab',
          type: 'Mock Platform Study',
          takeaway: 'Human-led story hooks outperform stock AI voiceovers by 44% on average watch time.',
        },
        {
          id: 'src-3',
          name: 'Design & Storytelling Weekly',
          type: 'Mock Editorial Digest',
          takeaway: 'High-contrast indigo & warm coral typography ranks highest in thumb-stop rate.',
        },
      ],
    };
  }

  if (intent === 'planning') {
    const platform = answers.platform || 'YouTube Channel';
    const cadence = answers.cadence || '2x Weekly (Deep + Short)';
    const goal = answers.goal || 'Build Loyal Community';
    return {
      panelType: 'planning',
      title: `${platform} Growth Blueprint${variantTag}`,
      strategySummary: `Built around "${topicSlug}" at a ${cadence} cadence to ${goal.toLowerCase()}. Combines flagship long-form storytelling with rapid short-form distribution.`,
      audiencePersona: {
        segment: 'Curious Builders, Students & Modern Creators (18–30)',
        painPoint: 'Overwhelmed by fragmented tools and inconsistent publishing habits.',
        promise: 'Clear, visual, honest breakdowns they can apply on the same day.',
      },
      pillars: [
        { name: 'Deep Tech Stories', share: '40%', cadence: 'Weekly Flagship', color: 'from-[#7657FF] to-[#54D6FF]' },
        { name: '60s Workflow Labs', share: '35%', cadence: 'Mid-Week Short', color: 'from-[#3D2C8D] to-[#FF5C8A]' },
        { name: 'Creator Behind-the-Scenes', share: '25%', cadence: 'Weekend Community', color: 'from-[#7657FF] to-[#FF8A5B]' },
      ],
      calendarSuggestions: [
        {
          id: 'sug-1',
          title: 'Why Most Tech Channels Sound Identical (And How to Fix It)',
          date: '2026-12-09',
          platform: platform.includes('Instagram') ? 'Instagram' : 'YouTube',
          status: 'Draft',
        },
        {
          id: 'sug-2',
          title: '60s Breakdown: My Adaptive AI Research Setup',
          date: '2026-12-11',
          platform: 'Instagram',
          status: 'Scheduled',
        },
        {
          id: 'sug-3',
          title: 'Lessons From Shipping 12 Episodes Without Burnout',
          date: '2026-12-14',
          platform: 'LinkedIn',
          status: 'Draft',
        },
      ],
    };
  }

  if (intent === 'video' || intent === 'image') {
    const duration = answers.duration || '60s Comedy Reel';
    const visualStyle = answers.visualStyle || answers.style || 'Warm Cinematic Comedy';
    const cast = creatorMemory?.characters?.slice(0, 2) || [];
    const altTitle =
      variant > 0
        ? `Campus Chaos: Midnight Wi-Fi Meltdown${variantTag}`
        : `College Life Comedy: The 11:58 PM Group Project${variantTag}`;

    return {
      panelType: 'media',
      title: intent === 'image' ? `Visual Direction: ${topicSlug}${variantTag}` : altTitle,
      meta: `${duration} • ${visualStyle} • Demo Preview Mode`,
      characters: cast.length
        ? cast
        : [
            {
              id: 'tmp-1',
              name: 'Rohan "Deadline" Verma',
              role: 'Optimistic Procrastinator',
              visualReference: 'Oversized hoodie, glowing laptop, midnight desk lamp',
            },
            {
              id: 'tmp-2',
              name: 'Maya Chen',
              role: 'Hyper-Prepared Partner',
              visualReference: 'Color-coded tablet, deadpan stare, iced matcha',
            },
          ],
      scenes: [
        {
          id: 'sc-1',
          number: 'Scene 01',
          timing: '0:00 – 0:08',
          title: 'The False Confidence Hook',
          visual: 'Tight close-up on glowing laptop clock reading 11:52 PM. Warm sunset desk lamp contrasts deep midnight dorm shadows.',
          dialogue: 'Rohan: "Relax Maya, uploading a 4GB presentation on hostel Wi-Fi takes like ten seconds."',
          gradient: 'from-[#11102B] via-[#3D2C8D] to-[#7657FF]',
        },
        {
          id: 'sc-2',
          number: 'Scene 02',
          timing: '0:08 – 0:24',
          title: 'The Progress Bar Freeze at 99%',
          visual: 'Split-screen reaction shot: frozen upload spinner on left, Maya holding three backup hotspots on right.',
          dialogue: 'Maya: "I brought a backup router, a thermal blanket, and a pre-written apology email."',
          gradient: 'from-[#3D2C8D] via-[#FF5C8A]/85 to-[#FF8A5B]/85',
        },
        {
          id: 'sc-3',
          number: 'Scene 03',
          timing: '0:24 – 0:45',
          title: 'The Corridor Sprint',
          visual: 'Handheld tracking shot down the college hallway as students cheer like a stadium finale.',
          dialogue: 'VO: "When the campus Wi-Fi drops, every student suddenly discovers Olympic cardio."',
          gradient: 'from-[#11102B] via-[#7657FF] to-[#54D6FF]',
        },
        {
          id: 'sc-4',
          number: 'Scene 04',
          timing: '0:45 – 0:60',
          title: '11:59:58 Submit Punchline',
          visual: 'Screen turns crisp cyan "Submitted". Both collapse; professor replies instantly with "Extended to Friday."',
          dialogue: 'Maya (staring directly at camera): "I am transferring to forestry."',
          gradient: 'from-[#3D2C8D] via-[#7657FF] to-[#FF5C8A]',
        },
      ],
      voiceover:
        'Upbeat lo-fi tick-tock percussion underneath crisp conversational dialogue. Leave a 0.6s beat of silence right before Maya delivers the final punchline.',
      caption:
        'Tag the teammate who says "don’t worry, I’ll upload it at 11:55." 😅🎓 #CampusChaos #CollegeLife #CreatorComedy',
    };
  }

  // Writing or Social
  const tone = answers.tone || 'Editorial & Thoughtful';
  const format = answers.format || (intent === 'social' ? 'Social Narrative Post' : 'Long-Form Blog Essay');
  const audience = answers.audience || 'Curious Creators & Students';
  const draftBodies = [
    `# The Quiet Shift From Prompts to Creative Memory\n\nEvery creator knows the friction of the blank text box. You spend ten minutes re-explaining your audience, your tone, and the recurring series you have been building for months—only to get a generic answer that sounds like everyone else on the feed.\n\nThe future of AI content creation is not a faster slot machine for one-off paragraphs. It is an adaptive creative partner that remembers your world.\n\n## 1. Why Context Beats Clever Prompts\nWhen your workspace already knows your recurring characters, pacing preferences, and past research briefs, ideation stops feeling repetitive. Instead of starting from zero, every draft begins in your authentic voice.\n\n## 2. One Idea, Many Native Shapes\nA single spark of curiosity—a trend you noticed at midnight—should smoothly evolve from structured research into a written essay, a visual carousel, or a storyboarded video without losing the thread.\n\n## 3. Keeping the Human Taste in the Driver’s Seat\nThe best creative software amplifies editorial judgment. It asks the right follow-up questions, surfaces sharp counter-angles, and leaves the final taste decisions with you.`,
    `# Designing Content People Actually Finish\n\nAttention is expensive, not because audiences stopped caring, but because feeds are flooded with content that has no point of view.\n\n## Start With Curiosity, Not Format\nBefore choosing whether a piece should be a blog, a YouTube essay, or a carousel, test the core insight. If the underlying observation surprises you, it will resonate with ${audience}.\n\n## Build Continuity Over Virality\nOne viral spike fades in 48 hours. A recognizable series, memorable visual palette, and consistent voice compound every single week.\n\n## The Takeaway\nTreat your AI assistant like a sharp creative producer: challenge its first draft, refine the rhythm, and ship ideas that sound unmistakably yours.`,
  ];

  return {
    panelType: 'writing',
    title: `${format}: ${topicSlug}${variantTag}`,
    tone,
    audience,
    outline: [
      'Hook: Name the real creative friction everyone feels',
      'Core Shift: Moving from isolated prompts to adaptive continuity',
      'Framework: How research flows cleanly into multi-format creation',
      'Closing Takeaway: Why human taste remains the differentiator',
    ],
    draft: draftBodies[variant % draftBodies.length],
    suggestions: [
      {
        id: 'edit-1',
        label: 'Sharpen opening hook',
        preview: 'Add a concrete 2 AM creator scenario in paragraph 1 for stronger relatability.',
        appendText: '\n\n> *Editor note: Imagine opening your laptop at 11:40 PM with a half-baked idea and seeing your past research and series notes already lined up.*',
      },
      {
        id: 'edit-2',
        label: 'Add punchy closing CTA',
        preview: 'Include a reader question to spark comments and discussion.',
        appendText: '\n\n**Question for you:** What part of your creative workflow still feels like starting from scratch every week?',
      },
    ],
  };
}
