import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import type { ToastMessage } from '../../types/kosmon';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

const ICON_MAP = {
  success: <CheckCircle2 className="h-4 w-4 text-emerald-700" />,
  warning: <AlertTriangle className="h-4 w-4 text-amber-700" />,
  error: <XCircle className="h-4 w-4 text-rose-700" />,
  info: <Info className="h-4 w-4 text-slate-700" />,
};

const BORDER_MAP = {
  success: 'border-emerald-200',
  warning: 'border-amber-200',
  error: 'border-rose-200',
  info: 'border-slate-200',
};

export const ToastContainer: React.FC<ToastContainerProps> = ({
  toasts,
  onDismiss,
}) => {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed right-4 bottom-20 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2 lg:bottom-5"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-start gap-3 rounded-xl border bg-white p-4 shadow-md ${BORDER_MAP[toast.type]}`}
        >
          <div className="mt-0.5 shrink-0">{ICON_MAP[toast.type]}</div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-900">{toast.title}</p>
            {toast.description && (
              <p className="mt-0.5 text-xs leading-relaxed text-slate-600 break-words">
                {toast.description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
            aria-label="Tutup notifikasi"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
