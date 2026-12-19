import {useState} from 'react';
import {
  ArrowRight,
  AudioWaveform,
  Check,
  Code2,
  MessageSquare,
  Network,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  AI_TOOLS,
  PORTFOLIO_PROFILE,
  TOOLBAR_MODULES,
  type AiToolId,
  type ToolbarModuleId,
} from '../data/portfolioData';

interface HeroSectionProps {
  selectedToolId: AiToolId;
  activeModuleId: ToolbarModuleId;
  onSelectTool: (id: AiToolId, scrollToLab: boolean) => void;
  onSelectModule: (id: ToolbarModuleId) => void;
  onCopyWhatsapp: () => void;
}

function ToolGlyph({id}: {id: AiToolId}) {
  switch (id) {
    case 'chatgpt':
      return (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="M12 3a4.5 4.5 0 0 1 4.2 3 4.5 4.5 0 0 1 3 5.2 4.5 4.5 0 0 1-2.2 5.8 4.5 4.5 0 0 1-5 3.9 4.5 4.5 0 0 1-5-3.9 4.5 4.5 0 0 1-2.2-5.8 4.5 4.5 0 0 1 3-5.2A4.5 4.5 0 0 1 12 3z" />
          <circle cx="12" cy="12" r="2.2" />
        </svg>
      );
    case 'gemini':
      return (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2C12 8.5 15.5 12 22 12C15.5 12 12 15.5 12 22C12 15.5 8.5 12 2 12C8.5 12 12 8.5 12 2Z" />
        </svg>
      );
    case 'claude':
      return (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
        </svg>
      );
    case 'midjourney':
      return (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 17h18l-2 3H5l-2-3z" />
          <path d="M6 17L12 5l6 12" />
          <path d="M12 5v12" />
        </svg>
      );
  }
}

function ModuleIcon({id}: {id: ToolbarModuleId}) {
  switch (id) {
    case 'sparkle':
      return <Sparkles className="h-4 w-4" aria-hidden="true" />;
    case 'neural':
      return <Network className="h-4 w-4" aria-hidden="true" />;
    case 'chat':
      return <MessageSquare className="h-4 w-4" aria-hidden="true" />;
    case 'voice':
      return <AudioWaveform className="h-4 w-4" aria-hidden="true" />;
    case 'code':
      return <Code2 className="h-4 w-4" aria-hidden="true" />;
    case 'cli':
      return <Terminal className="h-4 w-4" aria-hidden="true" />;
  }
}

export function WhatsAppIcon({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.5 14.08c-.23.64-1.34 1.23-1.85 1.31-.47.07-1.08.1-1.74-.11-.4-.13-.91-.3-1.57-.58-2.76-1.19-4.56-3.98-4.7-4.16-.14-.18-1.12-1.49-1.12-2.84 0-1.35.71-2.01.96-2.29.25-.27.55-.34.73-.34h.53c.17 0 .4-.06.62.48.23.55.78 1.9.85 2.04.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.8.86-1.07.18-.27.36-.23.61-.14.25.09 1.6.75 1.87.89.27.14.46.2.52.32.07.12.07.68-.16 1.32z" />
    </svg>
  );
}

export function HeroSection({
  selectedToolId,
  activeModuleId,
  onSelectTool,
  onSelectModule,
  onCopyWhatsapp,
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  const activeModule =
    TOOLBAR_MODULES.find((item) => item.id === activeModuleId) ??
    TOOLBAR_MODULES[0];

  return (
    <section id="home" className="scroll-mt-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Info Column */}
        <div className="order-2 flex flex-col items-start gap-6 lg:order-1 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-extrabold uppercase tracking-widest text-blue-700">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
            <span>{PORTFOLIO_PROFILE.kicker}</span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-700">{PORTFOLIO_PROFILE.cohort}</span>
          </div>

          <div className="relative pt-1">
            <div className="font-script -mb-4 -ml-1 text-6xl leading-none text-blue-600 drop-shadow-sm sm:text-7xl">
              AI
            </div>
            <h1 className="font-display text-7xl leading-[0.94] font-bold tracking-tight text-slate-900 sm:text-8xl">
              NOOB
            </h1>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              {PORTFOLIO_PROFILE.ownerNameUpper}
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed font-medium text-slate-600">
              Embracing the future, shaping AI experiences. Exploring modern AI
              tools, smart prompting, and creative automation with{' '}
              <span className="font-bold text-blue-700">
                {PORTFOLIO_PROFILE.cohort}
              </span>
              .
            </p>
          </div>

          {/* What I Do Dark Panel */}
          <div className="glass-dark w-full max-w-sm rounded-2xl p-5 text-white">
            <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="text-[11px] font-bold uppercase tracking-widest text-blue-300">
                What I Do
              </span>
              <span className="text-[11px] font-semibold text-slate-400">
                Skill Level
              </span>
            </div>
            <div className="mb-3 text-2xl font-extrabold tracking-tight text-white">
              {PORTFOLIO_PROFILE.whatIDoTitle}
            </div>
            <ul className="space-y-2 text-sm text-slate-200">
              {PORTFOLIO_PROFILE.whatIDoItems.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <Check
                    className="h-4 w-4 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#prompt-lab"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Open Prompt Lab
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onCopyWhatsapp}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 shadow-sm transition-colors hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="h-4 w-4 text-emerald-600" />
              <span>{PORTFOLIO_PROFILE.whatsappNumber}</span>
            </button>
          </div>
        </div>

        {/* Right Visual Column */}
        <div className="order-1 relative flex items-center justify-center lg:order-2 lg:col-span-6">
          <div className="relative w-full max-w-md px-2 sm:px-6 lg:px-2">
            {/* Floating AI Tool Quick-Select Chips on Left */}
            <div className="absolute left-0 top-12 z-20 flex flex-col gap-2.5 sm:-left-6 lg:-left-14">
              {AI_TOOLS.map((tool) => {
                const isActive = tool.id === selectedToolId;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => onSelectTool(tool.id, true)}
                    aria-label={`Load ${tool.name} prompt in Prompt Lab`}
                    className={`${tool.floatClass} ${tool.chipSurfaceClass} ${tool.chipRingClass} group flex items-center gap-2 rounded-2xl p-2 shadow-xl ring-1 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      isActive ? 'ring-2 ring-blue-500' : ''
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${tool.chipIconClass}`}
                    >
                      <ToolGlyph id={tool.id} />
                    </span>
                    <span className="hidden pr-1.5 text-xs font-bold sm:inline">
                      {tool.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Portrait Monitor Frame */}
            <div className="hero-monitor mx-auto w-[84%] sm:w-[86%]">
              <div className="hero-monitor-inner relative">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                  <span className="text-[11px] font-semibold tracking-wide text-slate-300">
                    {PORTFOLIO_PROFILE.brand}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300">
                    {PORTFOLIO_PROFILE.cohort}
                  </span>
                </div>

                {!imageError ? (
                  <img
                    src={PORTFOLIO_PROFILE.portraitSrc}
                    alt={PORTFOLIO_PROFILE.portraitAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="block h-auto w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-slate-900 px-6 text-center text-white">
                    <div className="font-script text-5xl text-blue-400">AI</div>
                    <div className="font-display mt-1 text-4xl font-bold tracking-tight">
                      TAHMID
                    </div>
                    <p className="mt-3 text-xs font-medium text-slate-400">
                      {PORTFOLIO_PROFILE.ownerName}
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 bg-slate-950/95 px-4 py-3 text-white">
                  <div>
                    <div className="text-xs font-bold text-white">
                      {PORTFOLIO_PROFILE.ownerName}
                    </div>
                    <div className="text-[11px] font-medium text-indigo-300">
                      {PORTFOLIO_PROFILE.whatIDoTitle} ·{' '}
                      {PORTFOLIO_PROFILE.cohort}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Floating Vertical AI Toolbar */}
            <div
              className="glass-dark absolute right-0 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-2 rounded-2xl p-2 text-slate-200 sm:-right-2 lg:-right-6"
              role="toolbar"
              aria-label="AI workflow modules"
            >
              {TOOLBAR_MODULES.map((mod) => {
                const isActive = mod.id === activeModuleId;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onSelectModule(mod.id)}
                    title={mod.shortTitle}
                    aria-label={mod.label}
                    aria-pressed={isActive}
                    className={`flex h-9 w-9 items-center justify-center rounded-xl transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                      mod.iconColorClass
                    } ${
                      isActive
                        ? 'scale-110 bg-blue-600/35 shadow-[0_0_16px_rgba(59,130,246,0.45)] ring-1 ring-blue-400/50'
                        : 'hover:scale-105 hover:bg-white/10'
                    }`}
                  >
                    <ModuleIcon id={mod.id} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Active AI Module Strip */}
      <div className="mt-10 flex flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-white/90 px-5 py-3 shadow-sm sm:flex-row sm:items-center">
        <div className="text-xs font-semibold text-slate-700 sm:text-sm">
          <span className="text-slate-500">Active AI Module:</span>{' '}
          <strong className="font-bold text-blue-700">
            {activeModule.label}
          </strong>
          <span className="hidden text-slate-300 md:inline" aria-hidden="true">
            {' '}
            ·{' '}
          </span>
          <span className="mt-0.5 block font-normal text-slate-600 md:mt-0 md:inline">
            {activeModule.description}
          </span>
        </div>
        <span className="shrink-0 text-xs font-medium text-slate-400">
          Select an icon on the AI bar
        </span>
      </div>
    </section>
  );
}
