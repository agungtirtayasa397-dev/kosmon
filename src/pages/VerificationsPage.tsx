import React, { useState } from 'react';
import { Check, Eye, FileImage, X } from 'lucide-react';
import type { PaymentVerification } from '../types/kosmon';
import { DemoBanner } from '../components/ui/DemoBanner';
import { StatusText } from '../components/ui/StatusText';
import { Modal } from '../components/ui/Modal';
import { formatRupiah } from '../utils/format';

interface VerificationsPageProps {
  verifications: PaymentVerification[];
  onVerifyAction: (id: string, action: 'disetujui' | 'ditolak') => void;
}

export const VerificationsPage: React.FC<VerificationsPageProps> = ({
  verifications,
  onVerifyAction,
}) => {
  const [filter, setFilter] = useState<'semua' | PaymentVerification['status']>('semua');
  const [previewItem, setPreviewItem] = useState<PaymentVerification | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const filtered = verifications.filter((v) => filter === 'semua' || v.status === filter);
  const pendingCount = verifications.filter((v) => v.status === 'menunggu').length;

  return (
    <div className="space-y-5">
      <DemoBanner context="Verifikasi Pembayaran Manual" />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex w-fit rounded-lg bg-slate-200/70 p-1">
          {(
            [
              { id: 'semua', label: 'Semua' },
              { id: 'menunggu', label: `Menunggu (${pendingCount})` },
              { id: 'disetujui', label: 'Disetujui' },
              { id: 'ditolak', label: 'Ditolak' },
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

        <p className="text-xs text-slate-500">
          Periksa mutasi rekening sebelum menyetujui pembayaran.
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
          <p className="text-sm font-medium text-slate-900">Tidak ada data verifikasi</p>
          <p className="mt-1 text-xs text-slate-500">
            Coba ubah filter status atau kirim simulasi bukti bayar dari menu Manajemen Tagihan.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-slate-500">{item.invoiceNumber}</p>
                    <h3 className="mt-1 text-base font-semibold text-slate-900">
                      <span className="font-mono">{item.roomCode}</span> · {item.tenantName}
                    </h3>
                  </div>
                  {item.status === 'menunggu' && <StatusText tone="warning" label="Menunggu" />}
                  {item.status === 'disetujui' && <StatusText tone="success" label="Disetujui" />}
                  {item.status === 'ditolak' && <StatusText tone="danger" label="Ditolak" />}
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-slate-100 pt-4 text-xs">
                  <div>
                    <dt className="text-slate-500">Nominal Dilaporkan</dt>
                    <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                      {formatRupiah(item.amount)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Metode</dt>
                    <dd className="mt-0.5 font-medium text-slate-900">{item.method}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Pengirim / Bank</dt>
                    <dd className="mt-0.5 text-slate-800">{item.bankInfo ?? '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Waktu Kirim</dt>
                    <dd className="mt-0.5 text-slate-800 tabular-nums">{item.submittedAt}</dd>
                  </div>
                </dl>

                {item.notes && (
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    Catatan: {item.notes}
                  </p>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setImgFailed(false);
                    setPreviewItem(item);
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Lihat Bukti</span>
                </button>

                {item.status === 'menunggu' && (
                  <>
                    <button
                      type="button"
                      onClick={() => onVerifyAction(item.id, 'disetujui')}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Setujui Lunas</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onVerifyAction(item.id, 'ditolak')}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 transition-colors hover:bg-rose-100 whitespace-nowrap"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Tolak</span>
                    </button>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal
        isOpen={Boolean(previewItem)}
        onClose={() => setPreviewItem(null)}
        title={`Bukti Pembayaran ${previewItem?.roomCode ?? ''}`}
        subtitle="Contoh gambar bukti transfer — pada tahap backend file diambil privat dari Supabase Storage"
        size="md"
      >
        {previewItem && (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              {previewItem.proofImageUrl && !imgFailed ? (
                <img
                  src={previewItem.proofImageUrl}
                  alt={`Ilustrasi bukti transfer DEMO untuk kamar ${previewItem.roomCode}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="mx-auto max-h-[380px] w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
                  <FileImage className="h-8 w-8 text-slate-400" aria-hidden="true" />
                  <p className="mt-2 text-sm font-medium text-slate-800">
                    {previewItem.proofLabel}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Placeholder berkas bukti pembayaran (Mode DEMO)
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span>{previewItem.proofLabel}</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {formatRupiah(previewItem.amount)}
              </span>
            </div>

            {previewItem.status === 'menunggu' && (
              <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    onVerifyAction(previewItem.id, 'ditolak');
                    setPreviewItem(null);
                  }}
                  className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-medium text-rose-700 hover:bg-rose-100"
                >
                  Tolak Bukti
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onVerifyAction(previewItem.id, 'disetujui');
                    setPreviewItem(null);
                  }}
                  className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-800"
                >
                  Setujui & Tandai Lunas
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
