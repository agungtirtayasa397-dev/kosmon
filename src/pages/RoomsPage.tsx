import React, { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import type { Room, RoomStatus, RoomType } from '../types/kosmon';
import { DemoBanner } from '../components/ui/DemoBanner';
import { StatusText } from '../components/ui/StatusText';
import { Modal } from '../components/ui/Modal';
import { formatRupiah } from '../utils/format';

interface RoomsPageProps {
  rooms: Room[];
  onUpdateRoom: (updated: Room) => void;
}

export const RoomsPage: React.FC<RoomsPageProps> = ({ rooms, onUpdateRoom }) => {
  const [filterStatus, setFilterStatus] = useState<'semua' | RoomStatus>('semua');
  const [floorFilter, setFloorFilter] = useState<'semua' | 1 | 2>('semua');
  const [search, setSearch] = useState('');
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [editPrice, setEditPrice] = useState('');
  const [editStatus, setEditStatus] = useState<RoomStatus>('kosong');
  const [editType, setEditType] = useState<RoomType>('Standar');

  const openRoomModal = (room: Room) => {
    setSelectedRoom(room);
    setEditPrice(String(room.monthlyPrice));
    setEditStatus(room.status);
    setEditType(room.type);
  };

  const handleSaveRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoom) return;
    const numericPrice = Number(editPrice);
    if (Number.isNaN(numericPrice) || numericPrice <= 0) return;

    onUpdateRoom({
      ...selectedRoom,
      monthlyPrice: numericPrice,
      status: editStatus,
      type: editType,
      currentTenantName: editStatus === 'terisi' ? selectedRoom.currentTenantName : undefined,
    });
    setSelectedRoom(null);
  };

  const filtered = rooms.filter((r) => {
    const matchStatus = filterStatus === 'semua' || r.status === filterStatus;
    const matchFloor = floorFilter === 'semua' || r.floor === floorFilter;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      r.code.toLowerCase().includes(q) ||
      r.type.toLowerCase().includes(q) ||
      (r.currentTenantName ?? '').toLowerCase().includes(q);
    return matchStatus && matchFloor && matchSearch;
  });

  const statusCounts = {
    semua: rooms.length,
    terisi: rooms.filter((r) => r.status === 'terisi').length,
    kosong: rooms.filter((r) => r.status === 'kosong').length,
    perbaikan: rooms.filter((r) => r.status === 'perbaikan').length,
  };

  return (
    <div className="space-y-5">
      <DemoBanner context="Manajemen Kamar (K-01 s.d. K-12)" />

      {/* Toolbar filter & pencarian */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg bg-slate-200/70 p-1">
            {(['semua', 'terisi', 'kosong', 'perbaikan'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFilterStatus(status)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors whitespace-nowrap ${
                  filterStatus === status
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {status} <span className="tabular-nums text-slate-400">({statusCounts[status]})</span>
              </button>
            ))}
          </div>

          <select
            aria-label="Filter lantai"
            value={floorFilter}
            onChange={(e) => {
              const val = e.target.value;
              setFloorFilter(val === 'semua' ? 'semua' : (Number(val) as 1 | 2));
            }}
            className="min-h-[36px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 focus:border-slate-900 focus:outline-none"
          >
            <option value="semua">Semua Lantai</option>
            <option value="1">Lantai 1</option>
            <option value="2">Lantai 2</option>
          </select>
        </div>

        <div className="relative w-full lg:w-64">
          <Search
            className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kode kamar atau penyewa..."
            className="min-h-[38px] w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 focus:border-slate-900 focus:outline-none"
          />
        </div>
      </div>

      {/* Tabel daftar kamar */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80 text-xs font-medium text-slate-500">
              <tr>
                <th className="px-5 py-3">Kode</th>
                <th className="px-4 py-3">Tipe & Fasilitas</th>
                <th className="px-4 py-3">Lantai</th>
                <th className="px-4 py-3">Penyewa Saat Ini</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Tarif / Bulan</th>
                <th className="px-5 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-sm text-slate-500">
                    Tidak ada kamar yang cocok dengan pencarian atau filter.
                  </td>
                </tr>
              ) : (
                filtered.map((room) => (
                  <tr key={room.id} className="transition-colors hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                      {room.code}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-slate-900">{room.type}</p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {room.facilities.join(' · ')}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 tabular-nums">
                      Lantai {room.floor}
                    </td>
                    <td className="px-4 py-3.5 text-sm text-slate-700">
                      {room.currentTenantName ?? <span className="text-slate-400">—</span>}
                    </td>
                    <td className="px-4 py-3.5">
                      {room.status === 'terisi' && <StatusText tone="success" label="Terisi" />}
                      {room.status === 'kosong' && <StatusText tone="neutral" label="Kosong" />}
                      {room.status === 'perbaikan' && <StatusText tone="warning" label="Perbaikan" />}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-sm font-medium text-slate-900 tabular-nums">
                      {formatRupiah(room.monthlyPrice)}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => openRoomModal(room)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap"
                      >
                        <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Atur</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal detail & edit kamar */}
      <Modal
        isOpen={Boolean(selectedRoom)}
        onClose={() => setSelectedRoom(null)}
        title={`Pengaturan Kamar ${selectedRoom?.code ?? ''}`}
        subtitle="Perubahan disimpan sementara di memori (DEMO)"
      >
        {selectedRoom && (
          <form onSubmit={handleSaveRoom} className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-xs text-slate-600">
              <div>
                <span className="text-slate-500">Lantai</span>
                <p className="mt-0.5 text-sm font-medium text-slate-900">
                  Lantai {selectedRoom.floor}
                </p>
              </div>
              <div>
                <span className="text-slate-500">Penyewa</span>
                <p className="mt-0.5 text-sm font-medium text-slate-900">
                  {selectedRoom.currentTenantName ?? 'Belum terisi'}
                </p>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Tipe Kamar
              </label>
              <select
                value={editType}
                onChange={(e) => setEditType(e.target.value as RoomType)}
                className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              >
                <option value="Standar">Standar</option>
                <option value="AC + Kamar Mandi Dalam">AC + Kamar Mandi Dalam</option>
                <option value="Eksekutif">Eksekutif</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Tarif Bulanan (Rupiah)
              </label>
              <input
                type="number"
                min={100000}
                step={50000}
                required
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Status Ketersediaan
              </label>
              <select
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value as RoomStatus)}
                className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              >
                <option value="terisi">Terisi</option>
                <option value="kosong">Kosong</option>
                <option value="perbaikan">Dalam Perbaikan</option>
              </select>
            </div>

            <div className="text-xs text-slate-500">
              Fasilitas: {selectedRoom.facilities.join(' · ')}
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setSelectedRoom(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800"
              >
                Simpan Perubahan
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
