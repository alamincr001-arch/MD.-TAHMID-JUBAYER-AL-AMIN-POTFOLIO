export type AiToolId = 'chatgpt' | 'gemini' | 'claude' | 'midjourney';

export type ToolbarModuleId =
  | 'sparkle'
  | 'neural'
  | 'chat'
  | 'voice'
  | 'code'
  | 'cli';

export interface AiTool {
  id: AiToolId;
  name: string;
  monogram: string;
  role: string;
  accentGradient: string;
  chipSurfaceClass: string;
  chipIconClass: string;
  chipRingClass: string;
  floatClass: string;
  prompt: string;
  reply: string;
}

export interface ToolbarModule {
  id: ToolbarModuleId;
  label: string;
  shortTitle: string;
  description: string;
  iconColorClass: string;
}

export interface QuickPrompt {
  label: string;
  prompt: string;
  reply: string;
}

export interface ChatMessage {
  id: string;
  role: string;
  text: string;
  isAI: boolean;
}

export const PORTFOLIO_PROFILE = {
  brand: 'AI Explorer',
  ownerName: 'MD. Tahmid Jubayer Al-Amin',
  ownerNameUpper: 'MD. TAHMID JUBAYER AL-AMIN',
  cohort: 'AI BATCH 3RD',
  cohortTitle: 'AI Batch 3rd',
  kicker: '100% Passion · AI Only',
  tagline:
    'Embracing the future, shaping AI experiences. Exploring modern AI tools, smart prompting, and creative automation with AI BATCH 3RD.',
  whatsappNumber: '0123456789',
  portraitSrc: '/assets/portrait.jpg',
  portraitAlt: 'MD. Tahmid Jubayer Al-Amin portrait',
  whatIDoTitle: 'AI NOOB',
  whatIDoItems: [
    'AI Learning & Exploration',
    'Prompt Crafting & Iteration',
    'AI Productivity & Creative Tools',
  ],
  defaultPrompt: 'Give me 3 beginner-friendly AI project ideas for AI Batch 3rd.',
  defaultPromptReply:
    '1) Personal Study Summarizer: paste class notes and generate flashcards. 2) Prompt Library Page: collect and test your best daily prompts. 3) Creative Poster Generator: combine strong copy with clean AI visual concepts.',
  availability: 'AI Learning & Projects',
  footerDescription:
    'Exploring AI tools, prompts, and modern creative workflows with AI Batch 3rd.',
};

export const AI_TOOLS: AiTool[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    monogram: 'GP',
    role: 'Brainstorming & Writing',
    accentGradient: 'from-emerald-500 to-teal-600',
    chipSurfaceClass: 'bg-slate-900 text-white ring-white/15',
    chipIconClass: 'bg-emerald-500/20 text-emerald-300',
    chipRingClass: 'hover:ring-emerald-400/50',
    floatClass: 'float-slow',
    prompt: 'Explain prompt engineering in 3 simple tips for an AI Noob.',
    reply:
      'Tip 1: Be specific about the role. Tip 2: Give context and examples. Tip 3: Iterate until the answer fits your goal.',
  },
  {
    id: 'gemini',
    name: 'Gemini',
    monogram: 'GE',
    role: 'Research & Multimodal AI',
    accentGradient: 'from-blue-500 to-indigo-600',
    chipSurfaceClass: 'bg-slate-900 text-white ring-blue-400/30',
    chipIconClass: 'bg-blue-500/25 text-blue-300',
    chipRingClass: 'hover:ring-blue-400/60',
    floatClass: 'float-mid',
    prompt: 'Create a beginner checklist to explore multimodal AI tools.',
    reply:
      '1) Summarize an image or PDF. 2) Draft structured study notes. 3) Turn rough ideas into a clean HTML webpage.',
  },
  {
    id: 'claude',
    name: 'Claude',
    monogram: 'CL',
    role: 'Long-form & Clear Coding',
    accentGradient: 'from-orange-500 to-amber-600',
    chipSurfaceClass: 'bg-slate-900 text-white ring-orange-400/30',
    chipIconClass: 'bg-orange-500/20 text-orange-300',
    chipRingClass: 'hover:ring-orange-400/60',
    floatClass: 'float-fast',
    prompt: 'Write a short, friendly bio for MD. Tahmid Jubayer Al-Amin.',
    reply:
      'MD. Tahmid Jubayer Al-Amin is an enthusiastic AI learner in AI Batch 3rd, exploring practical prompts and creative AI workflows.',
  },
  {
    id: 'midjourney',
    name: 'Midjourney',
    monogram: 'MJ',
    role: 'Visual & Vector Art Prompts',
    accentGradient: 'from-purple-500 to-pink-600',
    chipSurfaceClass: 'bg-white text-slate-900 ring-slate-200',
    chipIconClass: 'bg-slate-100 text-slate-800',
    chipRingClass: 'hover:ring-slate-400/70',
    floatClass: 'float-slow',
    prompt:
      'Minimalist black and white flat vector illustration of a wrapped gift box, clean ink outlines, plain white background.',
    reply:
      'Image prompt queued: High-contrast monochrome vector artwork ready to paste into your favorite AI image generator.',
  },
];

export const TOOLBAR_MODULES: ToolbarModule[] = [
  {
    id: 'sparkle',
    label: 'Sparkle: Ideation & Brainstorming',
    shortTitle: 'AI Sparkle',
    description: 'Turning rough concepts into structured project directions and creative hooks.',
    iconColorClass: 'text-blue-300',
  },
  {
    id: 'neural',
    label: 'Neural Models: LLMs & Reasoning',
    shortTitle: 'Neural Network',
    description: 'Comparing how different foundation models break down multi-step problems.',
    iconColorClass: 'text-purple-300',
  },
  {
    id: 'chat',
    label: 'AI Chat: Interactive Prompting',
    shortTitle: 'AI Chat',
    description: 'Iterating through role, context, and format constraints for clearer replies.',
    iconColorClass: 'text-cyan-300',
  },
  {
    id: 'voice',
    label: 'Voice AI: Speech & Audio Synthesis',
    shortTitle: 'Audio Waveform',
    description: 'Exploring voice-driven notes, summaries, and conversational narration tools.',
    iconColorClass: 'text-pink-300',
  },
  {
    id: 'code',
    label: 'Code AI: HTML, CSS & Automation',
    shortTitle: 'Code Assistant',
    description: 'Building clean landing pages, utilities, and rapid frontend prototypes.',
    iconColorClass: 'text-emerald-300',
  },
  {
    id: 'cli',
    label: 'Prompt CLI: Structured Workflows',
    shortTitle: 'Terminal Prompt',
    description: 'Standardizing repeatable prompt templates for everyday study and research.',
    iconColorClass: 'text-amber-300',
  },
];

export const QUICK_PROMPTS: QuickPrompt[] = [
  {
    label: 'Compare AI Models',
    prompt: 'Summarize how ChatGPT, Gemini, and Claude differ in 3 bullets.',
    reply:
      'ChatGPT excels at versatile brainstorming and everyday writing. Gemini shines with multimodal research across images, docs, and web context. Claude is great for thoughtful long-form drafting and clean, well-structured code.',
  },
  {
    label: 'Midjourney Vector',
    prompt:
      'Write a minimalist black and white vector gift box prompt for Midjourney.',
    reply:
      'Minimalist flat vector icon of a wrapped gift box with a crisp ribbon bow, uniform black ink linework, pure white background, no gradients, centered composition --style raw --v 6.',
  },
  {
    label: '7-Day Study Plan',
    prompt: 'Create a 7-day study plan for an AI Noob.',
    reply:
      'Day 1-2: Prompt basics & clear roles. Day 3: Summarize articles & notes. Day 4: Visual prompting experiments. Day 5: Draft a simple webpage. Day 6: Automate one daily task. Day 7: Publish your mini showcase.',
  },
];

export const STARTER_MESSAGES: ChatMessage[] = [
  {
    id: 'starter-prompt',
    role: 'Prompt',
    text: 'Start learning AI today. Stay curious, stay consistent & keep exploring.',
    isAI: false,
  },
  {
    id: 'starter-reply',
    role: 'AI Batch 3rd',
    text: 'Welcome to the AI NOOB Prompt Lab! Pick an AI tool above or send a prompt on the right to preview a sample response.',
    isAI: true,
  },
];

export const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'AI Tools', href: '#tools'},
  {label: 'Prompt Lab', href: '#prompt-lab'},
  {label: 'Connect', href: '#connect'},
] as const;

export const CHAT_LOG_STORAGE_KEY = 'ai_noob_prompt_log_v1';
