import {PORTFOLIO_PROFILE} from '../data/portfolioData';
import {WhatsAppIcon} from './HeroSection';

interface FooterProps {
  onCopyWhatsapp: () => void;
}

export function Footer({onCopyWhatsapp}: FooterProps) {
  return (
    <footer
      id="connect"
      className="mt-16 scroll-mt-24 rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-sm sm:p-7"
    >
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Let&apos;s Connect
          </div>
          <button
            type="button"
            onClick={onCopyWhatsapp}
            className="mt-1.5 inline-flex items-center gap-2 rounded-md py-0.5 text-base font-extrabold text-slate-900 transition-colors hover:text-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            <WhatsAppIcon className="h-5 w-5 text-emerald-600" />
            <span>{PORTFOLIO_PROFILE.whatsappNumber}</span>
          </button>
        </div>

        <div className="border-slate-200 md:col-span-4 md:border-l md:pl-5">
          <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
            {PORTFOLIO_PROFILE.footerDescription}
          </p>
        </div>

        <div className="border-slate-200 md:col-span-2 md:border-l md:pl-5">
          <div className="text-xs font-medium text-slate-500">Available for</div>
          <div className="mt-0.5 text-xs font-extrabold text-slate-900 sm:text-sm">
            {PORTFOLIO_PROFILE.availability}
          </div>
        </div>

        <div className="flex items-center gap-3 border-slate-200 md:col-span-3 md:justify-end md:border-l md:pl-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-0.5 shadow-md">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white text-xs font-black text-blue-700">
              AI
            </div>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-black tracking-tight text-slate-900">
              AI BATCH
            </div>
            <div className="text-sm font-black tracking-tight text-blue-600">
              3RD
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
