import React, { useState } from 'react';
import { Download } from 'lucide-react';
import type { Invoice, PaymentHistory, Room } from '../types/kosmon';
import { DemoBanner } from '../components/ui/DemoBanner';
import { StatCard } from '../components/ui/StatCard';
import { exportCsvFile, formatRupiah } from '../utils/format';

interface ReportsPageProps {
  rooms: Room[];
  invoices: Invoice[];
  payments: PaymentHistory[];
  onNotify: (title: string, description?: string, type?: 'success' | 'info') => void;
}

export const ReportsPage: React.FC<ReportsPageProps> = ({
  rooms,
  invoices,
  payments,
  onNotify,
}) => {
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null);

  const totalExpected = invoices.reduce((sum, i) => sum + i.amount, 0);
  const totalReceived = payments.reduce((sum, p) => sum + p.amount, 0);
  const totalPending = Math.max(totalExpected - totalReceived, 0);

  const collectionRate =
    totalExpected > 0 ? Math.round((totalReceived / totalExpected) * 100) : 0;

  const monthlyTrend = [
    { month: 'Jul 2026', amount: 13800000 },
    { month: 'Agu 2026', amount: 14200000 },
    { month: 'Sep 2026', amount: 15400000 },
    { month: 'Okt 2026', amount: 14800000 },
    { month: 'Nov 2026', amount: 16200000 },
    { month: 'Des 2026', amount: totalReceived },
  ];

  const maxAmount = Math.max(...monthlyTrend.map((m) => m.amount), 1);

  const transferTotal = payments
    .filter((p) => p.method === 'Transfer Bank')
    .reduce((sum, p) => sum + p.amount, 0);
  const cashTotal = payments
    .filter((p) => p.method === 'Tunai')
    .reduce((sum, p) => sum + p.amount, 0);

  const occupiedMonthlyPotential = rooms
    .filter((r) => r.status === 'terisi')
    .reduce((sum, r) => sum + r.monthlyPrice, 0);

  const handleExportCsv = () => {
    exportCsvFile(
      'kosmon-laporan-pendapatan-demo.csv',
      ['No Kwitansi', 'No Tagihan', 'Kamar', 'Penyewa', 'Metode', 'Tanggal', 'Nominal'],
      payments.map((p) => [
        p.receiptNumber,
        p.invoiceNumber,
        p.roomCode,
        p.tenantName,
        p.method,
        p.paidAt,
        p.amount,
      ])
    );
    onNotify(
      'Laporan CSV DEMO diunduh',
      'Berisi daftar pembayaran terverifikasi sementara dari sesi DEMO ini.',
      'success'
    );
  };

  return (
    <div className="space-y-6">
      <DemoBanner context="Laporan Pendapatan" />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Rekapitulasi Pendapatan Kos
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Dihitung dari pembayaran transfer bank dan tunai yang telah diverifikasi owner.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Unduh CSV (DEMO)</span>
        </button>
      </div>

      {/* Ringkasan */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Potensi Tagihan Terisi"
          value={formatRupiah(occupiedMonthlyPotential)}
          note={`${rooms.filter((r) => r.status === 'terisi').length} dari 12 kamar terisi`}
        />
        <StatCard
          label="Sudah Diterima (Lunas)"
          value={formatRupiah(totalReceived)}
          note={`${collectionRate}% dari tagihan periode ini`}
          tone="success"
        />
        <StatCard
          label="Belum Diterima / Tertunggak"
          value={formatRupiah(totalPending)}
          note="Termasuk menunggu verifikasi"
          tone={totalPending > 0 ? 'warning' : 'default'}
        />
        <StatCard
          label="Rincian Metode Bayar"
          value={formatRupiah(transferTotal)}
          note={`Transfer · Tunai ${formatRupiah(cashTotal)}`}
        />
      </div>

      {/* Grafik tren 6 bulan & Rincian per kamar */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Tren Pendapatan 6 Bulan Terakhir
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Bulan Desember 2026 mengikuti hasil verifikasi manual di sesi DEMO ini.
              </p>
            </div>
            {hoveredMonth && (
              <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                {hoveredMonth}
              </span>
            )}
          </div>

          <div className="mt-6 flex h-56 items-end justify-between gap-3 border-b border-slate-200 pb-2 sm:gap-5">
            {monthlyTrend.map((item) => {
              const heightPct = Math.max(8, Math.round((item.amount / maxAmount) * 100));
              const isCurrent = item.month === 'Des 2026';
              return (
                <div
                  key={item.month}
                  onMouseEnter={() =>
                    setHoveredMonth(`${item.month}: ${formatRupiah(item.amount)}`)
                  }
                  onMouseLeave={() => setHoveredMonth(null)}
                  className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <span className="hidden font-mono text-[10px] text-slate-500 tabular-nums sm:block">
                    {(item.amount / 1000000).toFixed(1)}jt
                  </span>
                  <div
                    style={{ height: `${heightPct}%` }}
                    className={`w-full max-w-[52px] rounded-t-md transition-opacity ${
                      isCurrent
                        ? 'bg-emerald-700 group-hover:opacity-90'
                        : 'bg-slate-800 group-hover:opacity-80'
                    }`}
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex justify-between gap-3 text-center text-[11px] font-medium text-slate-600 sm:gap-5">
            {monthlyTrend.map((item) => (
              <span key={item.month} className="flex-1 truncate">
                {item.month.replace(' 2026', '')}
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h3 className="text-base font-semibold text-slate-900">
              Pendapatan per Kamar
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">Status Desember 2026 (DEMO)</p>
          </div>
          <ul className="max-h-[300px] divide-y divide-slate-100 overflow-y-auto">
            {rooms.map((room) => {
              const paid = payments.find((p) => p.roomCode === room.code);
              return (
                <li
                  key={room.id}
                  className="flex items-center justify-between gap-3 px-5 py-2.5 text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono font-semibold text-slate-900">{room.code}</span>
                    <span className="truncate text-slate-600">
                      {room.currentTenantName ?? (room.status === 'perbaikan' ? 'Perbaikan' : 'Kosong')}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 font-mono tabular-nums ${
                      paid ? 'font-semibold text-emerald-700' : 'text-slate-400'
                    }`}
                  >
                    {paid ? formatRupiah(paid.amount) : '—'}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
};
