import React, { useState } from 'react';
import { Search } from 'lucide-react';
import type { KosSettings, PaymentHistory } from '../types/kosmon';
import { DemoBanner } from '../components/ui/DemoBanner';
import { StatusText } from '../components/ui/StatusText';
import { Modal } from '../components/ui/Modal';
import { formatDateID, formatRupiah } from '../utils/format';

interface PaymentsPageProps {
  payments: PaymentHistory[];
  settings: KosSettings;
}

export const PaymentsPage: React.FC<PaymentsPageProps> = ({ payments, settings }) => {
  const [search, setSearch] = useState('');
  const [methodFilter, setMethodFilter] = useState<'semua' | 'Transfer Bank' | 'Tunai'>('semua');
  const [selectedReceipt, setSelectedReceipt] = useState<PaymentHistory | null>(null);

  const filtered = payments.filter((p) => {
    const matchMethod = methodFilter === 'semua' || p.method === methodFilter;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      p.receiptNumber.toLowerCase().includes(q) ||
      p.invoiceNumber.toLowerCase().includes(q) ||
      p.roomCode.toLowerCase().includes(q) ||
      p.tenantName.toLowerCase().includes(q);
    return matchMethod && matchSearch;
  });

  const totalFiltered = filtered.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-5">
      <DemoBanner context="Riwayat Pembayaran" />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg bg-slate-200/70 p-1">
            {(['semua', 'Transfer Bank', 'Tunai'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMethodFilter(m)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  methodFilter === m
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m === 'semua' ? 'Semua' : m}
              </button>
            ))}
          </div>

          <span className="text-xs text-slate-500">
            Total ditampilkan:{' '}
            <strong className="font-mono font-semibold text-slate-900 tabular-nums">
              {formatRupiah(totalFiltered)}
            </strong>
          </span>
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kwitansi, kamar, atau nama..."
            className="min-h-[38px] w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 focus:border-slate-900 focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80 text-xs font-medium text-slate-500">
              <tr>
                <th className="px-5 py-3">No. Kwitansi</th>
                <th className="px-4 py-3">Kamar & Penyewa</th>
                <th className="px-4 py-3">Metode</th>
                <th className="px-4 py-3">Tanggal Bayar</th>
                <th className="px-4 py-3 text-right">Nominal</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-5 py-3 text-right">Kwitansi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-sm text-slate-500">
                    Tidak ada riwayat pembayaran yang sesuai.
                  </td>
                </tr>
              ) : (
                filtered.map((pay) => (
                  <tr key={pay.id} className="transition-colors hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-mono text-xs font-medium text-slate-700">
                      {pay.receiptNumber}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-slate-900">
                        <span className="font-mono font-semibold">{pay.roomCode}</span>
                        {' · '}
                        {pay.tenantName}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                        {pay.invoiceNumber}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-700">{pay.method}</td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 tabular-nums">
                      {formatDateID(pay.paidAt)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-sm font-semibold text-emerald-700 tabular-nums">
                      {formatRupiah(pay.amount)}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusText tone="success" label="Terverifikasi" />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedReceipt(pay)}
                        className="text-xs font-medium text-slate-700 hover:text-slate-900"
                      >
                        Lihat
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedReceipt)}
        onClose={() => setSelectedReceipt(null)}
        title={`Kwitansi ${selectedReceipt?.receiptNumber ?? ''}`}
        subtitle={`${settings.kosName} — Arsip verifikasi manual (DEMO)`}
      >
        {selectedReceipt && (
          <div className="space-y-4">
            <dl className="divide-y divide-slate-100 text-sm">
              <div className="flex justify-between py-2.5">
                <dt className="text-slate-500">No. Tagihan</dt>
                <dd className="font-mono text-slate-900">{selectedReceipt.invoiceNumber}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-slate-500">Kamar</dt>
                <dd className="font-mono font-semibold text-slate-900">
                  {selectedReceipt.roomCode}
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-slate-500">Penyewa</dt>
                <dd className="font-medium text-slate-900">{selectedReceipt.tenantName}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-slate-500">Metode Pembayaran</dt>
                <dd className="text-slate-900">{selectedReceipt.method}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-slate-500">Tanggal Diterima</dt>
                <dd className="tabular-nums text-slate-900">
                  {formatDateID(selectedReceipt.paidAt)}
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-slate-500">Diverifikasi oleh</dt>
                <dd className="text-slate-900">{selectedReceipt.verifiedBy}</dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="font-medium text-slate-900">Total Pembayaran</dt>
                <dd className="font-mono text-base font-semibold text-emerald-700 tabular-nums">
                  {formatRupiah(selectedReceipt.amount)}
                </dd>
              </div>
            </dl>
            {selectedReceipt.notes && (
              <p className="text-xs text-slate-500">Catatan: {selectedReceipt.notes}</p>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
