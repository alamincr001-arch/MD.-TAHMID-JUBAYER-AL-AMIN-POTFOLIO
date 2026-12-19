import {ArrowRight} from 'lucide-react';
import {AI_TOOLS, type AiToolId} from '../data/portfolioData';

interface ToolsSectionProps {
  selectedToolId: AiToolId;
  onSelectTool: (id: AiToolId, scrollToLab: boolean) => void;
}

export function ToolsSection({selectedToolId, onSelectTool}: ToolsSectionProps) {
  return (
    <section id="tools" className="mt-16 scroll-mt-24">
      <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            AI Stack
          </span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Popular AI Tools I Explore
          </h2>
        </div>
        <p className="text-xs font-medium text-slate-500 sm:text-sm">
          Click any card to load a starter prompt into the Prompt Lab below.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {AI_TOOLS.map((tool) => {
          const isSelected = tool.id === selectedToolId;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => onSelectTool(tool.id, true)}
              className={`group flex flex-col items-start rounded-2xl border bg-white p-5 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
                isSelected
                  ? 'border-blue-500 ring-1 ring-blue-500/20'
                  : 'border-slate-200 hover:border-blue-400'
              }`}
            >
              <div
                className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${tool.accentGradient} text-sm font-black tracking-wide text-white shadow-md`}
              >
                {tool.monogram}
              </div>

              <div className="text-base font-extrabold text-slate-900 transition-colors group-hover:text-blue-600">
                {tool.name}
              </div>
              <div className="mt-0.5 text-xs font-medium text-slate-500">
                {tool.role}
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-blue-600">
                {isSelected ? 'Loaded in Lab' : 'Load Prompt'}
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
