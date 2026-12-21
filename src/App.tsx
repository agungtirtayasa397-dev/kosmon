import { useState } from 'react';
import {
  DEMO_CALENDAR_EVENTS,
  DEMO_INVOICES,
  DEMO_LEASES,
  DEMO_PAYMENTS,
  DEMO_PROOF_IMAGE,
  DEMO_ROOMS,
  DEMO_SETTINGS,
  DEMO_TENANTS,
  DEMO_VERIFICATIONS,
} from './data/demoData';
import type {
  Invoice,
  KosSettings,
  Lease,
  MenuId,
  PaymentHistory,
  PaymentVerification,
  Room,
  Tenant,
  ToastMessage,
} from './types/kosmon';
import { LoginPage } from './pages/LoginPage';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { ToastContainer } from './components/ui/Toast';
import { DashboardPage } from './pages/DashboardPage';
import { RoomsPage } from './pages/RoomsPage';
import { TenantsPage } from './pages/TenantsPage';
import { LeasesPage } from './pages/LeasesPage';
import { InvoicesPage } from './pages/InvoicesPage';
import { VerificationsPage } from './pages/VerificationsPage';
import { PaymentsPage } from './pages/PaymentsPage';
import { CalendarPage } from './pages/CalendarPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  // Sesi login khusus owner sementara di memori (tanpa localStorage & tanpa Supabase Auth)
  const [isOwnerLoggedIn, setIsOwnerLoggedIn] = useState(false);
  const [ownerEmail, setOwnerEmail] = useState('owner@kosmon.demo');
  const [activeMenu, setActiveMenu] = useState<MenuId>('dashboard');

  // Seluruh data operasional DEMO disimpan murni di memori React
  const [rooms, setRooms] = useState<Room[]>(DEMO_ROOMS);
  const [tenants, setTenants] = useState<Tenant[]>(DEMO_TENANTS);
  const [leases, setLeases] = useState<Lease[]>(DEMO_LEASES);
  const [invoices, setInvoices] = useState<Invoice[]>(DEMO_INVOICES);
  const [verifications, setVerifications] =
    useState<PaymentVerification[]>(DEMO_VERIFICATIONS);
  const [payments, setPayments] = useState<PaymentHistory[]>(DEMO_PAYMENTS);
  const [settings, setSettings] = useState<KosSettings>(DEMO_SETTINGS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (
    title: string,
    description?: string,
    type: ToastMessage['type'] = 'info'
  ) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, description, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4500);
  };

  const handleLoginDemo = (email: string) => {
    setOwnerEmail(email);
    setIsOwnerLoggedIn(true);
    setActiveMenu('dashboard');
    addToast(
      'Masuk ke Mode DEMO',
      `Menampilkan data contoh 12 kamar untuk ${email}.`,
      'success'
    );
  };

  const handleLogout = () => {
    setIsOwnerLoggedIn(false);
    addToast('Anda telah keluar dari panel pemilik kos.', undefined, 'info');
  };

  const handleUpdateRoom = (updated: Room) => {
    setRooms((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
    addToast(
      `Kamar ${updated.code} diperbarui (DEMO)`,
      'Perubahan hanya disimpan sementara di memori.',
      'success'
    );
  };

  const handleAddTenant = (newTenant: Omit<Tenant, 'id'>) => {
    const tenant: Tenant = { ...newTenant, id: `t-${Date.now()}` };
    setTenants((prev) => [tenant, ...prev]);
    if (tenant.roomCode) {
      setRooms((prev) =>
        prev.map((r) =>
          r.code === tenant.roomCode
            ? { ...r, status: 'terisi', currentTenantName: tenant.fullName }
            : r
        )
      );
    }
    addToast(
      `Penyewa ${tenant.fullName} ditambahkan (DEMO)`,
      tenant.roomCode
        ? `Ditempatkan sementara di kamar ${tenant.roomCode}.`
        : 'Tersimpan sementara di memori.',
      'success'
    );
  };

  const handleAddLease = (newLease: Omit<Lease, 'id'>) => {
    const lease: Lease = { ...newLease, id: `l-${Date.now()}` };
    setLeases((prev) => [lease, ...prev]);
    setRooms((prev) =>
      prev.map((r) =>
        r.code === lease.roomCode
          ? { ...r, status: 'terisi', currentTenantName: lease.tenantName }
          : r
      )
    );
    addToast(
      `Kontrak ${lease.roomCode} dibuat (DEMO)`,
      `Penyewa: ${lease.tenantName}.`,
      'success'
    );
  };

  const handleAddInvoice = (newInvoice: Omit<Invoice, 'id'>) => {
    const invoice: Invoice = { ...newInvoice, id: `inv-${Date.now()}` };
    setInvoices((prev) => [invoice, ...prev]);
    addToast(
      `Tagihan ${invoice.invoiceNumber} dibuat (DEMO)`,
      'Tautan unggah bukti pembayaran siap disalin.',
      'success'
    );
  };

  const handleSubmitTenantProof = (
    invoice: Invoice,
    method: 'Transfer Bank' | 'Tunai',
    bankInfo: string,
    notes: string,
    proofLabel: string
  ) => {
    const newVerification: PaymentVerification = {
      id: `ver-${Date.now()}`,
      invoiceNumber: invoice.invoiceNumber,
      roomCode: invoice.roomCode,
      tenantName: invoice.tenantName,
      amount: invoice.amount,
      method,
      bankInfo,
      submittedAt: 'Baru saja (DEMO)',
      proofLabel,
      proofImageUrl: DEMO_PROOF_IMAGE,
      notes: notes || undefined,
      status: 'menunggu',
    };

    setVerifications((prev) => [newVerification, ...prev]);
    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === invoice.id
          ? { ...inv, status: 'menunggu_verifikasi' }
          : inv
      )
    );
    addToast(
      `Bukti pembayaran ${invoice.roomCode} dikirim (DEMO)`,
      'Silakan buka menu Verifikasi Pembayaran untuk memeriksa.',
      'success'
    );
  };

  const handleVerifyAction = (id: string, action: 'disetujui' | 'ditolak') => {
    const target = verifications.find((v) => v.id === id);
    if (!target) return;

    setVerifications((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: action } : v))
    );

    if (action === 'disetujui') {
      setInvoices((prev) =>
        prev.map((inv) =>
          inv.invoiceNumber === target.invoiceNumber
            ? { ...inv, status: 'lunas' }
            : inv
        )
      );
      setPayments((prev) => [
        {
          id: `pay-${Date.now()}`,
          receiptNumber: `KWT-DEMO-${String(prev.length + 1).padStart(3, '0')}`,
          invoiceNumber: target.invoiceNumber,
          roomCode: target.roomCode,
          tenantName: target.tenantName,
          amount: target.amount,
          method: target.method,
          paidAt: '2026-12-21',
          verifiedBy: 'Owner (DEMO)',
          notes: target.notes,
        },
        ...prev,
      ]);
      addToast(
        `Pembayaran ${target.roomCode} disetujui`,
        'Tagihan ditandai Lunas dan kwitansi DEMO ditambahkan ke Riwayat Pembayaran.',
        'success'
      );
    } else {
      setInvoices((prev) =>
        prev.map((inv) =>
          inv.invoiceNumber === target.invoiceNumber
            ? { ...inv, status: 'belum_bayar' }
            : inv
        )
      );
      addToast(
        `Pembayaran ${target.roomCode} ditolak`,
        'Status tagihan dikembalikan ke Belum Bayar di memori.',
        'warning'
      );
    }
  };

  const handleSaveSettings = (updated: KosSettings) => {
    setSettings(updated);
    addToast(
      'Pengaturan disimpan sementara (DEMO)',
      'Perubahan berlaku selama sesi ini dan belum tersambung ke Supabase.',
      'success'
    );
  };

  const pendingVerificationCount = verifications.filter(
    (v) => v.status === 'menunggu'
  ).length;

  return (
    <>
      {!isOwnerLoggedIn ? (
        <LoginPage onLoginDemo={handleLoginDemo} />
      ) : (
        <DashboardLayout
          activeMenu={activeMenu}
          onSelectMenu={setActiveMenu}
          pendingVerificationCount={pendingVerificationCount}
          ownerEmail={ownerEmail}
          kosName={settings.kosName}
          onLogout={handleLogout}
        >
          {activeMenu === 'dashboard' && (
            <DashboardPage
              rooms={rooms}
              invoices={invoices}
              verifications={verifications}
              payments={payments}
              calendarEvents={DEMO_CALENDAR_EVENTS}
              onNavigate={setActiveMenu}
            />
          )}
          {activeMenu === 'rooms' && (
            <RoomsPage rooms={rooms} onUpdateRoom={handleUpdateRoom} />
          )}
          {activeMenu === 'tenants' && (
            <TenantsPage
              tenants={tenants}
              rooms={rooms}
              onAddTenant={handleAddTenant}
            />
          )}
          {activeMenu === 'leases' && (
            <LeasesPage
              leases={leases}
              rooms={rooms}
              tenants={tenants}
              onAddLease={handleAddLease}
            />
          )}
          {activeMenu === 'invoices' && (
            <InvoicesPage
              invoices={invoices}
              rooms={rooms}
              settings={settings}
              onAddInvoice={handleAddInvoice}
              onSubmitTenantProof={handleSubmitTenantProof}
              onNotify={addToast}
            />
          )}
          {activeMenu === 'verifications' && (
            <VerificationsPage
              verifications={verifications}
              onVerifyAction={handleVerifyAction}
            />
          )}
          {activeMenu === 'payments' && (
            <PaymentsPage payments={payments} settings={settings} />
          )}
          {activeMenu === 'calendar' && (
            <CalendarPage events={DEMO_CALENDAR_EVENTS} />
          )}
          {activeMenu === 'reports' && (
            <ReportsPage
              rooms={rooms}
              invoices={invoices}
              payments={payments}
              onNotify={addToast}
            />
          )}
          {activeMenu === 'settings' && (
            <SettingsPage
              settings={settings}
              onSaveSettings={handleSaveSettings}
            />
          )}
        </DashboardLayout>
      )}

      <ToastContainer
        toasts={toasts}
        onDismiss={(id) =>
          setToasts((prev) => prev.filter((item) => item.id !== id))
        }
      />
    </>
  );
}
