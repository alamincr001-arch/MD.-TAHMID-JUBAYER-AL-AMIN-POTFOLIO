interface ToastProps {
  message: string;
  visible: boolean;
}

export function Toast({message, visible}: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold tracking-wide text-white shadow-xl ring-1 ring-white/10 transition-all duration-200 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      {message}
    </div>
  );
}
