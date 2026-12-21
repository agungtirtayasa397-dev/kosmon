import React, { useState } from 'react';
import { Copy, ExternalLink, Plus, Search, Upload } from 'lucide-react';
import type { Invoice, InvoiceStatus, KosSettings, Room } from '../types/kosmon';
import { DemoBanner } from '../components/ui/DemoBanner';
import { StatusText } from '../components/ui/StatusText';
import { Modal } from '../components/ui/Modal';
import { copyToClipboard, formatDateID, formatRupiah } from '../utils/format';

interface InvoicesPageProps {
  invoices: Invoice[];
  rooms: Room[];
  settings: KosSettings;
  onAddInvoice: (invoice: Omit<Invoice, 'id'>) => void;
  onSubmitTenantProof: (
    invoice: Invoice,
    method: 'Transfer Bank' | 'Tunai',
    bankInfo: string,
    notes: string,
    proofLabel: string
  ) => void;
  onNotify: (title: string, description?: string, type?: 'success' | 'info' | 'warning') => void;
}

export const InvoicesPage: React.FC<InvoicesPageProps> = ({
  invoices,
  rooms,
  settings,
  onAddInvoice,
  onSubmitTenantProof,
  onNotify,
}) => {
  const [statusFilter, setStatusFilter] = useState<'semua' | InvoiceStatus>('semua');
  const [search, setSearch] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [previewInvoice, setPreviewInvoice] = useState<Invoice | null>(null);

  const [newRoomCode, setNewRoomCode] = useState(rooms[0]?.code ?? 'K-01');
  const [newPeriod, setNewPeriod] = useState('Januari 2027');
  const [newDueDate, setNewDueDate] = useState('2027-01-05');

  const [proofMethod, setProofMethod] = useState<'Transfer Bank' | 'Tunai'>('Transfer Bank');
  const [proofBank, setProofBank] = useState('');
  const [proofFileName, setProofFileName] = useState('');
  const [proofNotes, setProofNotes] = useState('');

  const filtered = invoices.filter((inv) => {
    const matchStatus = statusFilter === 'semua' || inv.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      inv.invoiceNumber.toLowerCase().includes(q) ||
      inv.roomCode.toLowerCase().includes(q) ||
      inv.tenantName.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const handleCopyLink = async (inv: Invoice) => {
    const uploadUrl = `${window.location.origin}/bayar/${inv.paymentUploadToken}`;
    const copied = await copyToClipboard(uploadUrl);
    onNotify(
      copied ? `Tautan ${inv.roomCode} disalin` : `Tautan khusus ${inv.roomCode} (DEMO)`,
      copied
        ? `${uploadUrl} — penyewa mengunggah bukti tanpa login.`
        : `Salin manual: ${uploadUrl}`,
      copied ? 'success' : 'info'
    );
  };

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const room = rooms.find((r) => r.code === newRoomCode);
    if (!room) return;
    const tokenSuffix = Math.random().toString(36).slice(2, 7);
    onAddInvoice({
      invoiceNumber: `INV-DEMO-${room.code.replace('-', '')}-${tokenSuffix.toUpperCase()}`,
      roomCode: room.code,
      tenantName: room.currentTenantName ?? 'Penyewa Baru',
      period: newPeriod.trim() || 'Januari 2027',
      amount: room.monthlyPrice,
      dueDate: newDueDate,
      status: 'belum_bayar',
      paymentUploadToken: `tkn-${room.code.toLowerCase()}-${tokenSuffix}`,
    });
    setIsAddOpen(false);
  };

  const handleTenantProofSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!previewInvoice) return;
    onSubmitTenantProof(
      previewInvoice,
      proofMethod,
      proofMethod === 'Transfer Bank'
        ? proofBank.trim() || 'Transfer Bank (DEMO)'
        : 'Pembayaran Tunai ke Pengelola',
      proofNotes.trim(),
      proofFileName || `bukti-${previewInvoice.roomCode.toLowerCase()}-demo.jpg`
    );
    setProofBank('');
    setProofFileName('');
    setProofNotes('');
    setPreviewInvoice(null);
  };

  return (
    <div className="space-y-5">
      <DemoBanner context="Manajemen Tagihan" />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="inline-flex w-fit flex-wrap rounded-lg bg-slate-200/70 p-1">
          {(
            [
              { id: 'semua', label: 'Semua' },
              { id: 'lunas', label: 'Lunas' },
              { id: 'menunggu_verifikasi', label: 'Cek bukti' },
              { id: 'belum_bayar', label: 'Belum bayar' },
              { id: 'terlambat', label: 'Terlambat' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                statusFilter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-56">
            <Search
              className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari tagihan atau kamar..."
              className="min-h-[38px] w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 focus:border-slate-900 focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Buat Tagihan</span>
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80 text-xs font-medium text-slate-500">
              <tr>
                <th className="px-5 py-3">No. Tagihan</th>
                <th className="px-4 py-3">Kamar & Penyewa</th>
                <th className="px-4 py-3">Jatuh Tempo</th>
                <th className="px-4 py-3 text-right">Nominal</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-5 py-3 text-right">Tautan Bukti Bayar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-sm text-slate-500">
                    Tidak ada tagihan yang cocok dengan filter saat ini.
                  </td>
                </tr>
              ) : (
                filtered.map((inv) => (
                  <tr key={inv.id} className="transition-colors hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-mono text-xs font-medium text-slate-700">
                      {inv.invoiceNumber}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-slate-900">
                        <span className="font-mono font-semibold">{inv.roomCode}</span>
                        {' · '}
                        {inv.tenantName}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">{inv.period}</p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 tabular-nums">
                      {formatDateID(inv.dueDate)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-sm font-medium text-slate-900 tabular-nums">
                      {formatRupiah(inv.amount)}
                    </td>
                    <td className="px-4 py-3.5">
                      {inv.status === 'lunas' && <StatusText tone="success" label="Lunas" />}
                      {inv.status === 'menunggu_verifikasi' && (
                        <StatusText tone="warning" label="Menunggu verifikasi" />
                      )}
                      {inv.status === 'belum_bayar' && (
                        <StatusText tone="neutral" label="Belum bayar" />
                      )}
                      {inv.status === 'terlambat' && (
                        <StatusText tone="danger" label="Terlambat" />
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleCopyLink(inv)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap"
                          title="Salin tautan khusus penyewa"
                        >
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Salin</span>
                        </button>
                        {inv.status !== 'lunas' && (
                          <button
                            type="button"
                            onClick={() => setPreviewInvoice(inv)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap"
                            title="Pratinjau halaman unggah bukti tanpa login"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Uji</span>
                          </button>
                        )}
                      </div>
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
        title="Terbitkan Tagihan Baru (DEMO)"
        subtitle="Menghasilkan nomor tagihan dan token tautan unggah bukti di memori"
      >
        <form onSubmit={handleCreateInvoice} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700">
              Pilih Kamar
            </label>
            <select
              value={newRoomCode}
              onChange={(e) => setNewRoomCode(e.target.value)}
              className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
            >
              {rooms.map((r) => (
                <option key={r.id} value={r.code}>
                  {r.code} — {r.currentTenantName ?? 'Kosong'} ({formatRupiah(r.monthlyPrice)})
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Periode Tagihan
              </label>
              <input
                type="text"
                required
                value={newPeriod}
                onChange={(e) => setNewPeriod(e.target.value)}
                className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Tanggal Jatuh Tempo
              </label>
              <input
                type="date"
                required
                value={newDueDate}
                onChange={(e) => setNewDueDate(e.target.value)}
                className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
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
              Buat Tagihan
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={Boolean(previewInvoice)}
        onClose={() => setPreviewInvoice(null)}
        title="Pratinjau Tautan Unggah Bukti (DEMO)"
        subtitle="Simulasi halaman aman untuk penyewa tanpa login — tidak menampilkan data penyewa lain"
      >
        {previewInvoice && (
          <form onSubmit={handleTenantProofSubmit} className="space-y-4">
            <div className="rounded-lg bg-slate-50 p-4 text-xs">
              <p className="font-mono text-[11px] text-slate-500">
                /bayar/{previewInvoice.paymentUploadToken}
              </p>
              <div className="mt-2 flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Kamar {previewInvoice.roomCode} · {previewInvoice.period}
                  </p>
                  <p className="mt-0.5 text-slate-600">
                    Jatuh tempo: {formatDateID(previewInvoice.dueDate)}
                  </p>
                </div>
                <p className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                  {formatRupiah(previewInvoice.amount)}
                </p>
              </div>
              <div className="mt-3 border-t border-slate-200 pt-2.5 text-slate-600">
                Transfer manual ke: <strong className="text-slate-900">{settings.bankName} {settings.bankAccountNumber}</strong> a.n. {settings.bankAccountHolder}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Metode Pembayaran
              </label>
              <div className="inline-flex rounded-lg bg-slate-100 p-1">
                {(['Transfer Bank', 'Tunai'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setProofMethod(m)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      proofMethod === m
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {proofMethod === 'Transfer Bank' && (
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  Bank & Nama Pengirim
                </label>
                <input
                  type="text"
                  value={proofBank}
                  onChange={(e) => setProofBank(e.target.value)}
                  placeholder="Contoh: BCA · a.n. Nama Penyewa"
                  className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Pilih File Bukti (Simulasi DEMO)
              </label>
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 px-4 py-4 text-xs text-slate-600 transition-colors hover:bg-slate-50">
                <Upload className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <span>{proofFileName || 'Klik untuk memilih foto struk / bukti transfer'}</span>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    setProofFileName(file ? file.name : '');
                  }}
                />
              </label>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Catatan untuk Owner (Opsional)
              </label>
              <input
                type="text"
                value={proofNotes}
                onChange={(e) => setProofNotes(e.target.value)}
                placeholder="Mis. sudah transfer pagi ini"
                className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setPreviewInvoice(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Tutup
              </button>
              <button
                type="submit"
                className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800"
              >
                Kirim ke Antrean Verifikasi
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
