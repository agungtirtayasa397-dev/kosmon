import React, { useState } from 'react';
import { Lock, Search, Plus } from 'lucide-react';
import type { Room, Tenant } from '../types/kosmon';
import { DemoBanner } from '../components/ui/DemoBanner';
import { StatusText } from '../components/ui/StatusText';
import { Modal } from '../components/ui/Modal';
import { formatDateID } from '../utils/format';

interface TenantsPageProps {
  tenants: Tenant[];
  rooms: Room[];
  onAddTenant: (tenant: Omit<Tenant, 'id'>) => void;
}

export const TenantsPage: React.FC<TenantsPageProps> = ({
  tenants,
  rooms,
  onAddTenant,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'semua' | 'aktif' | 'keluar'>('semua');
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [notes, setNotes] = useState('');

  const availableRooms = rooms.filter((r) => r.status === 'kosong');

  const filtered = tenants.filter((t) => {
    const matchStatus = statusFilter === 'semua' || t.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      t.fullName.toLowerCase().includes(q) ||
      (t.roomCode ?? '').toLowerCase().includes(q) ||
      t.phone.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    onAddTenant({
      fullName: fullName.trim(),
      phone: phone.trim(),
      emergencyContact: emergencyContact.trim() || 'Belum diisi',
      idCardStatus: 'belum_lengkap',
      status: 'aktif',
      roomCode: roomCode || undefined,
      checkInDate: '2026-12-21',
      notes: notes.trim() || undefined,
    });
    setFullName('');
    setPhone('');
    setEmergencyContact('');
    setRoomCode('');
    setNotes('');
    setIsAddOpen(false);
  };

  return (
    <div className="space-y-5">
      <DemoBanner context="Data Penyewa" />

      <div className="flex items-start gap-2.5 text-xs text-slate-600">
        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-700" aria-hidden="true" />
        <p>
          Data pribadi penyewa bersifat privat dan hanya dapat dibuka melalui panel pemilik kos. Tidak ada login penyewa atau direktori publik.
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg bg-slate-200/70 p-1">
            {(['semua', 'aktif', 'keluar'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors whitespace-nowrap ${
                  statusFilter === st
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="relative flex-1 sm:w-64">
            <Search
              className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama, HP, atau kamar..."
              className="min-h-[38px] w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 focus:border-slate-900 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsAddOpen(true)}
          className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Tambah Penyewa</span>
        </button>
      </div>

      {/* Tabel */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[660px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80 text-xs font-medium text-slate-500">
              <tr>
                <th className="px-5 py-3">Kamar</th>
                <th className="px-4 py-3">Nama Penyewa</th>
                <th className="px-4 py-3">No. HP / WhatsApp</th>
                <th className="px-4 py-3">Kelengkapan KTP</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-5 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-sm text-slate-500">
                    Tidak ada data penyewa yang sesuai.
                  </td>
                </tr>
              ) : (
                filtered.map((tenant) => (
                  <tr key={tenant.id} className="transition-colors hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-mono text-sm font-semibold text-slate-900">
                      {tenant.roomCode ?? '—'}
                    </td>
                    <td className="px-4 py-3.5 font-medium text-slate-900">
                      {tenant.fullName}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-600 tabular-nums">
                      {tenant.phone}
                    </td>
                    <td className="px-4 py-3.5">
                      {tenant.idCardStatus === 'terverifikasi' ? (
                        <StatusText tone="success" label="Lengkap" />
                      ) : (
                        <StatusText tone="warning" label="Belum lengkap" />
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusText
                        tone={tenant.status === 'aktif' ? 'navy' : 'neutral'}
                        label={tenant.status === 'aktif' ? 'Aktif' : 'Keluar'}
                        withIcon={false}
                      />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedTenant(tenant)}
                        className="text-xs font-medium text-slate-700 hover:text-slate-900"
                      >
                        Detail
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Detail Penyewa */}
      <Modal
        isOpen={Boolean(selectedTenant)}
        onClose={() => setSelectedTenant(null)}
        title={selectedTenant?.fullName ?? 'Detail Penyewa'}
        subtitle="Arsip privat khusus pemilik kos (DEMO)"
      >
        {selectedTenant && (
          <dl className="divide-y divide-slate-100 text-sm">
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Kamar</dt>
              <dd className="font-mono font-semibold text-slate-900">
                {selectedTenant.roomCode ?? 'Belum ditempatkan'}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">No. HP / WhatsApp</dt>
              <dd className="font-mono text-slate-900 tabular-nums">{selectedTenant.phone}</dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="shrink-0 text-slate-500">Kontak Darurat</dt>
              <dd className="text-right text-slate-900">{selectedTenant.emergencyContact}</dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Tanggal Masuk</dt>
              <dd className="text-slate-900 tabular-nums">
                {selectedTenant.checkInDate ? formatDateID(selectedTenant.checkInDate) : '—'}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="shrink-0 text-slate-500">Catatan Owner</dt>
              <dd className="text-right text-slate-700">
                {selectedTenant.notes ?? 'Tidak ada catatan.'}
              </dd>
            </div>
          </dl>
        )}
      </Modal>

      {/* Modal Tambah Penyewa (DEMO) */}
      <Modal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        title="Tambah Data Penyewa (DEMO)"
        subtitle="Data ditambahkan ke memori sementara dan tidak disimpan ke Supabase"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700">
              Nama Lengkap
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Contoh: Reza Mahendra"
              className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                No. HP / WhatsApp
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0812-xxxx-xxxx"
                className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm focus:border-slate-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Pilih Kamar Kosong (Opsional)
              </label>
              <select
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value)}
                className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
              >
                <option value="">Belum ditentukan</option>
                {availableRooms.map((r) => (
                  <option key={r.id} value={r.code}>
                    {r.code} — {r.type}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700">
              Kontak Darurat
            </label>
            <input
              type="text"
              value={emergencyContact}
              onChange={(e) => setEmergencyContact(e.target.value)}
              placeholder="08xx-xxxx-xxxx (Orang tua / Wali)"
              className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700">
              Catatan Tambahan
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Mis. menunggu foto KTP terbaru"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
            />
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
              Simpan Penyewa
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
