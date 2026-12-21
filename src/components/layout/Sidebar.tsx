import React from 'react';
import { Building2, LogOut, X } from 'lucide-react';
import { NAV_ITEMS, type NavItem } from '../../config/navigation';
import type { MenuId } from '../../types/kosmon';

interface SidebarProps {
  activeMenu: MenuId;
  onSelectMenu: (menu: MenuId) => void;
  pendingVerificationCount: number;
  ownerEmail: string;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onLogout: () => void;
}

const SECTION_LABELS: Record<NavItem['section'], string> = {
  operasional: 'Operasional',
  keuangan: 'Keuangan',
  sistem: 'Sistem',
};

export const Sidebar: React.FC<SidebarProps> = ({
  activeMenu,
  onSelectMenu,
  pendingVerificationCount,
  ownerEmail,
  mobileOpen,
  onCloseMobile,
  onLogout,
}) => {
  const handleSelect = (id: MenuId) => {
    onSelectMenu(id);
    onCloseMobile();
  };

  const sections: NavItem['section'][] = ['operasional', 'keuangan', 'sistem'];

  const renderContent = () => (
    <div className="flex h-full flex-col bg-slate-900 text-slate-100">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-800 px-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white">
            <Building2 className="h-4 w-4" aria-hidden="true" />
          </div>
          <span className="text-base font-semibold tracking-tight text-white whitespace-nowrap">
            KOSMON
          </span>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white lg:hidden"
          aria-label="Tutup menu navigasi"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav aria-label="Menu utama" className="flex-1 space-y-5 overflow-y-auto px-3 py-5">
        {sections.map((sec) => {
          const items = NAV_ITEMS.filter((item) => item.section === sec);
          return (
            <div key={sec}>
              <p className="px-3 pb-1.5 text-[11px] font-medium text-slate-400">
                {SECTION_LABELS[sec]}
              </p>
              <div className="space-y-0.5">
                {items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeMenu === item.id;
                  const showCount =
                    item.id === 'verifications' && pendingVerificationCount > 0;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      className={`flex min-h-[40px] w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                        isActive
                          ? 'bg-white text-slate-900'
                          : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="truncate whitespace-nowrap">{item.label}</span>
                      </span>
                      {showCount && (
                        <span
                          className={`shrink-0 font-mono text-xs font-semibold tabular-nums ${
                            isActive ? 'text-amber-700' : 'text-amber-400'
                          }`}
                        >
                          {pendingVerificationCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="shrink-0 border-t border-slate-800 p-4">
        <div className="mb-3 px-1">
          <p className="text-xs font-semibold text-white truncate">Pemilik Kos (Owner)</p>
          <p className="mt-0.5 text-xs text-slate-400 truncate">{ownerEmail}</p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="whitespace-nowrap">Keluar dari Panel</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 lg:block">
        {renderContent()}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] shadow-xl">
            {renderContent()}
          </aside>
        </div>
      )}
    </>
  );
};
