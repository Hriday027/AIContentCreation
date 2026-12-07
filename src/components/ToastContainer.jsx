import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-full max-w-sm flex-col gap-2.5 sm:right-6 sm:bottom-6"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-start gap-3 rounded-xl border border-[#B8A7FF]/25 bg-[#18153D] px-4 py-3 text-sm text-[#F7F5FF] shadow-[0_14px_40px_rgba(7,6,20,0.65)]"
        >
          {toast.type === 'info' ? (
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#54D6FF]" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A5B]" aria-hidden="true" />
          )}
          <p className="flex-1 leading-snug">{toast.message}</p>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="inline-flex min-h-6 min-w-6 items-center justify-center rounded-md text-[#B8A7FF]/75 transition-colors hover:bg-white/10 hover:text-[#F7F5FF]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
