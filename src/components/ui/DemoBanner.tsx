import React from 'react';
import { Info } from 'lucide-react';

interface DemoBannerProps {
  context?: string;
}

export const DemoBanner: React.FC<DemoBannerProps> = ({ context }) => {
  return (
    <div
      role="note"
      className="flex flex-col gap-1.5 rounded-lg border border-amber-200/90 bg-amber-50/70 px-4 py-2.5 text-xs text-amber-950 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-2 sm:items-center">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 sm:mt-0" aria-hidden="true" />
        <p className="leading-relaxed">
          <span className="font-semibold">Data Contoh (DEMO)</span>
          {context ? ` — ${context}. ` : ' — '}
          Perubahan hanya tersimpan sementara di memori browser, tanpa localStorage dan belum terhubung ke Supabase.
        </p>
      </div>
      <span className="shrink-0 font-mono text-[11px] font-medium text-amber-800 whitespace-nowrap">
        MODE DEMO
      </span>
    </div>
  );
};
