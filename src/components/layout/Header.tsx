import React from 'react';
import { Menu } from 'lucide-react';
import { NAV_ITEMS } from '../../config/navigation';
import type { MenuId } from '../../types/kosmon';

interface HeaderProps {
  activeMenu: MenuId;
  kosName: string;
  onOpenMobile: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeMenu,
  kosName,
  onOpenMobile,
}) => {
  const current = NAV_ITEMS.find((item) => item.id === activeMenu);

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xs sm:h-16 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobile}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
          aria-label="Buka menu navigasi"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex min-w-0 items-center gap-2 text-sm">
          <span className="hidden text-slate-500 whitespace-nowrap sm:inline truncate max-w-[200px]">
            {kosName}
          </span>
          <span className="hidden text-slate-300 sm:inline" aria-hidden="true">
            /
          </span>
          <h1 className="truncate font-semibold text-slate-900 whitespace-nowrap">
            {current?.label ?? 'KOSMON'}
          </h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3 text-xs text-slate-600">
        <span className="hidden font-mono text-amber-800 whitespace-nowrap sm:inline">
          DATA DEMO
        </span>
        <span className="hidden text-slate-300 sm:inline" aria-hidden="true">
          ·
        </span>
        <span className="font-medium text-slate-900 whitespace-nowrap">Owner</span>
      </div>
    </header>
  );
};
