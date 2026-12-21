import React, { useState } from 'react';
import type { MenuId } from '../../types/kosmon';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { NAV_ITEMS } from '../../config/navigation';

interface DashboardLayoutProps {
  activeMenu: MenuId;
  onSelectMenu: (menu: MenuId) => void;
  pendingVerificationCount: number;
  ownerEmail: string;
  kosName: string;
  onLogout: () => void;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  activeMenu,
  onSelectMenu,
  pendingVerificationCount,
  ownerEmail,
  kosName,
  onLogout,
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const quickMobileMenus: MenuId[] = [
    'dashboard',
    'rooms',
    'invoices',
    'verifications',
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        activeMenu={activeMenu}
        onSelectMenu={onSelectMenu}
        pendingVerificationCount={pendingVerificationCount}
        ownerEmail={ownerEmail}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onLogout={onLogout}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          activeMenu={activeMenu}
          kosName={kosName}
          onOpenMobile={() => setMobileOpen(true)}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-5 pb-24 sm:px-6 sm:py-6 lg:pb-10">
          {children}
        </main>

        {/* Navigasi cepat bawah khusus mobile, tinggi ringkas (56px) agar tetap nyaman */}
        <nav
          aria-label="Navigasi cepat mobile"
          className="fixed right-0 bottom-0 left-0 z-30 grid h-14 grid-cols-4 border-t border-slate-200 bg-white lg:hidden"
        >
          {quickMobileMenus.map((menuId) => {
            const item = NAV_ITEMS.find((n) => n.id === menuId)!;
            const Icon = item.icon;
            const isActive = activeMenu === menuId;
            return (
              <button
                key={menuId}
                type="button"
                onClick={() => onSelectMenu(menuId)}
                className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                  isActive ? 'text-slate-900' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <span className="relative">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {menuId === 'verifications' && pendingVerificationCount > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-600 px-1 font-mono text-[10px] font-semibold text-white tabular-nums">
                      {pendingVerificationCount}
                    </span>
                  )}
                </span>
                <span className="whitespace-nowrap">{item.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
