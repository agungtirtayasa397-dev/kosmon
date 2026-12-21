import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Lease, Room, Tenant } from '../types/kosmon';
import { DemoBanner } from '../components/ui/DemoBanner';
import { StatusText } from '../components/ui/StatusText';
import { Modal } from '../components/ui/Modal';
import { formatDateID, formatRupiah } from '../utils/format';

interface LeasesPageProps {
  leases: Lease[];
  rooms: Room[];
  tenants: Tenant[];
  onAddLease: (lease: Omit<Lease, 'id'>) => void;
}

export const LeasesPage: React.FC<LeasesPageProps> = ({
  leases,
  rooms,
  tenants,
  onAddLease,
}) => {
  const [filter, setFilter] = useState<'semua' | Lease['status']>('semua');
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [roomCode, setRoomCode] = useState(rooms[0]?.code ?? 'K-04');
  const [tenantName, setTenantName] = useState(tenants[0]?.fullName ?? '');
  const [startDate, setStartDate] = useState('2026-12-21');
  const [endDate, setEndDate] = useState('2027-12-21');
  const [dueDay, setDueDay] = useState('5');
  const [depositAmount, setDepositAmount] = useState('500000');

  const filtered = leases.filter((l) => filter === 'semua' || l.status === filter);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const room = rooms.find((r) => r.code === roomCode);
    if (!room || !tenantName.trim()) return;

    onAddLease({
      roomCode,
      tenantName: tenantName.trim(),
      startDate,
      endDate,
      dueDay: Math.min(28, Math.max(1, Number(dueDay) || 1)),
      monthlyRate: room.monthlyPrice,
      depositAmount: Math.max(0, Number(depositAmount) || 0),
      status: 'aktif',
    });
    setIsAddOpen(false);
  };

  return (
    <div className="space-y-5">
      <DemoBanner context="Manajemen Penyewaan" />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex w-fit rounded-lg bg-slate-200/70 p-1">
          {(
            [
              { id: 'semua', label: 'Semua' },
              { id: 'aktif', label: 'Aktif' },
              { id: 'akan_berakhir', label: 'Akan Berakhir' },
              { id: 'selesai', label: 'Selesai' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsAddOpen(true)}
          className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Buat Penyewaan</span>
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80 text-xs font-medium text-slate-500">
              <tr>
                <th className="px-5 py-3">Kamar</th>
                <th className="px-4 py-3">Penyewa</th>
                <th className="px-4 py-3">Periode Kontrak</th>
                <th className="px-4 py-3">Jatuh Tempo</th>
                <th className="px-4 py-3 text-right">Tarif / Bulan</th>
                <th className="px-4 py-3 text-right">Deposit</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-sm text-slate-500">
                    Tidak ada kontrak sewa pada kategori ini.
                  </td>
                </tr>
              ) : (
                filtered.map((lease) => (
                  <tr key={lease.id} className="transition-colors hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-mono text-sm font-semibold text-slate-900">
                      {lease.roomCode}
                    </td>
                    <td className="px-4 py-3.5 font-medium text-slate-900">
                      {lease.tenantName}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 tabular-nums">
                      {formatDateID(lease.startDate)} – {formatDateID(lease.endDate)}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-700 tabular-nums">
                      Setiap tanggal {lease.dueDay}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-sm font-medium text-slate-900 tabular-nums">
                      {formatRupiah(lease.monthlyRate)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-xs text-slate-600 tabular-nums">
                      {formatRupiah(lease.depositAmount)}
                    </td>
                    <td className="px-5 py-3.5">
                      {lease.status === 'aktif' && <StatusText tone="success" label="Aktif" />}
                      {lease.status === 'akan_berakhir' && (
                        <StatusText tone="warning" label="Akan berakhir" />
                      )}
                      {lease.status === 'selesai' && <StatusText tone="neutral" label="Selesai" />}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        title="Buat Penyewaan Baru (DEMO)"
        subtitle="Mencatat kontrak sewa sementara di memori"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Kode Kamar
              </label>
              <select
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value)}
                className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
              >
                {rooms.map((r) => (
                  <option key={r.id} value={r.code}>
                    {r.code} ({formatRupiah(r.monthlyPrice)})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Nama Penyewa
              </label>
              <input
                type="text"
                required
                value={tenantName}
                onChange={(e) => setTenantName(e.target.value)}
                placeholder="Nama lengkap penyewa"
                className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Tanggal Mulai
              </label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Tanggal Berakhir
              </label>
              <input
                type="date"
                required
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Tanggal Jatuh Tempo (1–28)
              </label>
              <input
                type="number"
                min={1}
                max={28}
                required
                value={dueDay}
                onChange={(e) => setDueDay(e.target.value)}
                className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums focus:border-slate-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Deposit (Rupiah)
              </label>
              <input
                type="number"
                min={0}
                step={50000}
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={() => setIsAddOpen(false)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800"
            >
              Simpan Kontrak
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
