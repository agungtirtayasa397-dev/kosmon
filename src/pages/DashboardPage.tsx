import React from 'react';
import { ArrowRight } from 'lucide-react';
import type {
  CalendarEvent,
  Invoice,
  MenuId,
  PaymentHistory,
  PaymentVerification,
  Room,
} from '../types/kosmon';
import { DemoBanner } from '../components/ui/DemoBanner';
import { StatCard } from '../components/ui/StatCard';
import { StatusText } from '../components/ui/StatusText';
import { formatDateID, formatRupiah } from '../utils/format';

interface DashboardPageProps {
  rooms: Room[];
  invoices: Invoice[];
  verifications: PaymentVerification[];
  payments: PaymentHistory[];
  calendarEvents: CalendarEvent[];
  onNavigate: (menu: MenuId) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  rooms,
  invoices,
  verifications,
  payments,
  calendarEvents,
  onNavigate,
}) => {
  const occupiedCount = rooms.filter((r) => r.status === 'terisi').length;
  const emptyCount = rooms.filter((r) => r.status === 'kosong').length;
  const maintenanceCount = rooms.filter((r) => r.status === 'perbaikan').length;

  const paidTotal = payments.reduce((sum, p) => sum + p.amount, 0);
  const pendingVerifications = verifications.filter((v) => v.status === 'menunggu');
  const overdueInvoices = invoices.filter((i) => i.status === 'terlambat');
  const overdueTotal = overdueInvoices.reduce((sum, i) => sum + i.amount, 0);

  return (
    <div className="space-y-6">
      <DemoBanner context="Dashboard Utama" />

      {/* Ringkasan KPI */}
      <section aria-label="Ringkasan statistik" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Okupansi Kamar"
          value={`${occupiedCount} / ${rooms.length}`}
          note={`${emptyCount} kosong · ${maintenanceCount} perbaikan`}
          onClick={() => onNavigate('rooms')}
        />
        <StatCard
          label="Pendapatan Terverifikasi"
          value={formatRupiah(paidTotal)}
          note={`${payments.length} pembayaran tercatat`}
          tone="success"
          onClick={() => onNavigate('payments')}
        />
        <StatCard
          label="Menunggu Verifikasi"
          value={`${pendingVerifications.length} Bukti`}
          note="Perlu pemeriksaan manual owner"
          tone={pendingVerifications.length > 0 ? 'warning' : 'default'}
          onClick={() => onNavigate('verifications')}
        />
        <StatCard
          label="Tagihan Terlambat"
          value={`${overdueInvoices.length} Kamar`}
          note={overdueTotal > 0 ? `Total ${formatRupiah(overdueTotal)}` : 'Tidak ada keterlambatan'}
          tone={overdueInvoices.length > 0 ? 'danger' : 'success'}
          onClick={() => onNavigate('invoices')}
        />
      </section>

      {/* Peta 12 Kamar + Antrean Kerja */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
        {/* Daftar 12 kamar (K-01 s.d. K-12) */}
        <section className="rounded-xl border border-slate-200 bg-white xl:col-span-2">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Status 12 Kamar (K-01 – K-12)
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Klik kamar mana pun untuk membuka halaman Manajemen Kamar
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('rooms')}
              className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-slate-700 transition-colors hover:text-slate-900 whitespace-nowrap"
            >
              <span>Kelola</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 divide-x divide-y divide-slate-100 sm:grid-cols-3 md:grid-cols-4">
            {rooms.map((room) => {
              const roomInvoice = invoices.find((inv) => inv.roomCode === room.code);
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => onNavigate('rooms')}
                  className="flex flex-col items-start p-4 text-left transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-slate-900"
                >
                  <div className="flex w-full items-center justify-between gap-1">
                    <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                      {room.code}
                    </span>
                    <span className="text-[11px] text-slate-400">Lt. {room.floor}</span>
                  </div>

                  <p className="mt-2 w-full truncate text-xs font-medium text-slate-800">
                    {room.currentTenantName ?? (room.status === 'perbaikan' ? 'Dalam perbaikan' : 'Kosong')}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-500 tabular-nums">
                    {formatRupiah(room.monthlyPrice)}
                  </p>

                  <div className="mt-3 pt-1">
                    {room.status === 'kosong' && (
                      <StatusText tone="neutral" label="Kosong" withIcon={false} />
                    )}
                    {room.status === 'perbaikan' && (
                      <StatusText tone="warning" label="Perbaikan" withIcon={false} />
                    )}
                    {room.status === 'terisi' && !roomInvoice && (
                      <StatusText tone="success" label="Terisi" withIcon={false} />
                    )}
                    {room.status === 'terisi' && roomInvoice?.status === 'lunas' && (
                      <StatusText tone="success" label="Lunas" />
                    )}
                    {room.status === 'terisi' && roomInvoice?.status === 'menunggu_verifikasi' && (
                      <StatusText tone="warning" label="Cek bukti" />
                    )}
                    {room.status === 'terisi' && roomInvoice?.status === 'belum_bayar' && (
                      <StatusText tone="neutral" label="Belum bayar" />
                    )}
                    {room.status === 'terisi' && roomInvoice?.status === 'terlambat' && (
                      <StatusText tone="danger" label="Terlambat" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Kolom kanan: Antrean verifikasi & Jadwal terdekat */}
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
              <h2 className="text-base font-semibold text-slate-900">
                Perlu Verifikasi
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('verifications')}
                className="text-xs font-medium text-slate-700 hover:text-slate-900 whitespace-nowrap"
              >
                Lihat semua
              </button>
            </div>

            {pendingVerifications.length === 0 ? (
              <div className="px-5 py-6 text-center">
                <p className="text-sm font-medium text-slate-800">Antrean bersih</p>
                <p className="mt-1 text-xs text-slate-500">
                  Semua bukti pembayaran DEMO telah Anda periksa.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {pendingVerifications.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate('verifications')}
                      className="w-full px-5 py-3.5 text-left transition-colors hover:bg-slate-50"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-medium text-slate-900">
                          <span className="font-mono font-semibold">{item.roomCode}</span>
                          {' · '}
                          {item.tenantName}
                        </span>
                        <span className="shrink-0 font-mono text-xs font-semibold text-slate-900 tabular-nums">
                          {formatRupiah(item.amount)}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="truncate">{item.method} · {item.submittedAt}</span>
                        <StatusText tone="warning" label="Menunggu" withIcon={false} />
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
              <h2 className="text-base font-semibold text-slate-900">
                Agenda Terdekat
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('calendar')}
                className="text-xs font-medium text-slate-700 hover:text-slate-900 whitespace-nowrap"
              >
                Kalender
              </button>
            </div>
            <ul className="divide-y divide-slate-100">
              {calendarEvents.slice(0, 5).map((ev) => (
                <li
                  key={ev.id}
                  className="flex items-center justify-between gap-3 px-5 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900">
                      <span className="font-mono font-semibold">{ev.roomCode}</span>
                      {' · '}
                      {ev.tenantName}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                      {formatDateID(ev.date)}
                    </p>
                  </div>
                  {ev.type === 'terlambat' && (
                    <StatusText tone="danger" label="Terlambat" withIcon={false} />
                  )}
                  {ev.type === 'jatuh_tempo' && (
                    <StatusText tone="warning" label="Jatuh tempo" withIcon={false} />
                  )}
                  {ev.type === 'keluar' && (
                    <StatusText tone="neutral" label="Keluar" withIcon={false} />
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};
