import {useEffect, useRef} from 'react';
import {Copy, RotateCcw, Sparkles} from 'lucide-react';
import {
  QUICK_PROMPTS,
  type AiTool,
  type ChatMessage,
} from '../data/portfolioData';

interface PromptLabProps {
  selectedTool: AiTool;
  promptInput: string;
  chatLog: ChatMessage[];
  isRunning: boolean;
  onPromptChange: (value: string) => void;
  onSelectQuickPrompt: (prompt: string) => void;
  onRunPrompt: () => void;
  onCopyPrompt: () => void;
  onClearLog: () => void;
}

export function PromptLab({
  selectedTool,
  promptInput,
  chatLog,
  isRunning,
  onPromptChange,
  onSelectQuickPrompt,
  onRunPrompt,
  onCopyPrompt,
  onClearLog,
}: PromptLabProps) {
  const logContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = logContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [chatLog]);

  return (
    <section
      id="prompt-lab"
      className="mt-16 grid scroll-mt-24 grid-cols-1 gap-6 lg:grid-cols-12"
    >
      {/* Left: AI Chat History Panel */}
      <div className="glass-dark flex flex-col justify-between rounded-2xl p-5 text-white lg:col-span-5">
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="text-sm font-bold tracking-wide text-white">
              AI Chat History
            </h2>
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Prompt Log
            </span>
          </div>

          <div
            ref={logContainerRef}
            className="max-h-72 space-y-3 overflow-y-auto pr-1 text-sm leading-relaxed"
          >
            {chatLog.map((entry) => (
              <div
                key={entry.id}
                className={
                  entry.isAI
                    ? 'rounded-xl bg-gradient-to-r from-blue-600/30 to-purple-600/30 p-3.5 text-white ring-1 ring-white/10'
                    : 'rounded-xl bg-white/10 p-3.5 text-slate-200'
                }
              >
                <div
                  className={`mb-1 text-[10px] font-bold uppercase tracking-wider ${
                    entry.isAI ? 'text-emerald-300' : 'text-blue-300'
                  }`}
                >
                  [ {entry.role} ]
                </div>
                <p className="whitespace-pre-wrap">{entry.text}</p>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onClearLog}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 py-2.5 text-xs font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Clear Prompt Log
        </button>
      </div>

      {/* Right: CTRL + PROMPT Window */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-2xl lg:col-span-7">
        <div className="flex items-center justify-between bg-blue-600 px-5 py-3 text-white">
          <div className="text-xs font-extrabold tracking-widest">
            CTRL + PROMPT
          </div>
          <div className="text-xs font-bold text-blue-100">
            {selectedTool.name}
          </div>
        </div>

        <div className="p-5 text-white sm:p-6">
          <p className="mb-5 text-lg leading-snug font-medium text-slate-100 sm:text-xl">
            You don&apos;t need to be a pro to start with AI.
            <br />
            <span className="font-bold text-blue-400">
              Keep Learning. Keep Building. Keep Exploring.
            </span>
          </p>

          <label
            htmlFor="prompt-input"
            className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400"
          >
            Try a Prompt
          </label>

          <textarea
            id="prompt-input"
            rows={3}
            value={promptInput}
            onChange={(e) => onPromptChange(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                e.preventDefault();
                onRunPrompt();
              }
            }}
            placeholder="Write a simple AI prompt idea here..."
            className="w-full resize-none rounded-xl border border-white/15 bg-slate-900 p-3.5 text-sm leading-relaxed text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          />

          <div className="mt-3 flex flex-wrap gap-2">
            {QUICK_PROMPTS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onSelectQuickPrompt(item.prompt)}
                className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-slate-300 transition-colors hover:border-blue-400 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onRunPrompt}
              disabled={isRunning}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {isRunning ? 'Running...' : 'Run Demo Prompt'}
            </button>

            <button
              type="button"
              onClick={onCopyPrompt}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              Copy Prompt
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
