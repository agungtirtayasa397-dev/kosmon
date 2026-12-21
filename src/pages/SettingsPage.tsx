import React, { useState } from 'react';
import { Save } from 'lucide-react';
import type { KosSettings } from '../types/kosmon';
import { DemoBanner } from '../components/ui/DemoBanner';
import { StatusText } from '../components/ui/StatusText';
import { isSupabaseConfigured, supabaseStatus } from '../lib/supabase';

interface SettingsPageProps {
  settings: KosSettings;
  onSaveSettings: (updated: KosSettings) => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  settings,
  onSaveSettings,
}) => {
  const [form, setForm] = useState<KosSettings>(settings);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({
      ...form,
      graceDays: Math.min(30, Math.max(0, Number(form.graceDays) || 0)),
    });
  };

  return (
    <div className="space-y-6">
      <DemoBanner context="Pengaturan Aplikasi" />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        {/* Form profil & rekening manual */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-2"
        >
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-semibold text-slate-900">
              Profil Properti & Rekening Transfer Manual
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Informasi rekening ditampilkan di pratinjau tautan unggah bukti pembayaran penyewa.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Nama Properti Kos
              </label>
              <input
                type="text"
                required
                value={form.kosName}
                onChange={(e) => setForm({ ...form, kosName: e.target.value })}
                className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                WhatsApp Pengelola
              </label>
              <input
                type="text"
                value={form.whatsappAdmin}
                onChange={(e) => setForm({ ...form, whatsappAdmin: e.target.value })}
                className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700">
              Alamat Kos
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Nama Bank
              </label>
              <input
                type="text"
                required
                value={form.bankName}
                onChange={(e) => setForm({ ...form, bankName: e.target.value })}
                className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Nomor Rekening
              </label>
              <input
                type="text"
                required
                value={form.bankAccountNumber}
                onChange={(e) =>
                  setForm({ ...form, bankAccountNumber: e.target.value })
                }
                className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Atas Nama Rekening
              </label>
              <input
                type="text"
                required
                value={form.bankAccountHolder}
                onChange={(e) =>
                  setForm({ ...form, bankAccountHolder: e.target.value })
                }
                className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Toleransi Keterlambatan (Hari)
              </label>
              <input
                type="number"
                min={0}
                max={30}
                value={form.graceDays}
                onChange={(e) =>
                  setForm({ ...form, graceDays: Number(e.target.value) })
                }
                className="min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end border-t border-slate-100 pt-4">
            <button
              type="submit"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-slate-900 px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>Simpan Pengaturan (DEMO)</span>
            </button>
          </div>
        </form>

        {/* Status Integrasi Backend & Hosting */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-semibold text-slate-900">
              Status Koneksi Backend
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Ringkasan transparan untuk Tahap 1
            </p>
          </div>

          <dl className="divide-y divide-slate-100 text-xs">
            <div className="flex items-center justify-between gap-2 py-3">
              <dt className="text-slate-600">Supabase Database</dt>
              <dd>
                <StatusText
                  tone={isSupabaseConfigured ? 'success' : 'warning'}
                  label={isSupabaseConfigured ? 'Terkonfigurasi' : 'Belum terhubung'}
                />
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2 py-3">
              <dt className="text-slate-600">Supabase Auth (Owner)</dt>
              <dd>
                <StatusText tone="warning" label="Mode DEMO" />
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2 py-3">
              <dt className="text-slate-600">Supabase Storage</dt>
              <dd>
                <StatusText tone="warning" label="Belum terhubung" />
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2 py-3">
              <dt className="text-slate-600">Payment Gateway</dt>
              <dd>
                <StatusText tone="neutral" label="Tidak dipakai (Manual)" withIcon={false} />
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2 py-3">
              <dt className="text-slate-600">Penyimpanan lokal</dt>
              <dd>
                <StatusText tone="neutral" label="Memori saja" withIcon={false} />
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2 py-3">
              <dt className="text-slate-600">Target Deployment</dt>
              <dd className="font-medium text-slate-900">
                {supabaseStatus.deploymentTarget}
              </dd>
            </div>
          </dl>

          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            Tahap 1 sengaja berjalan tanpa <code>localStorage</code> sebagai database dan tanpa login penyewa. Jika halaman dimuat ulang, data kembali ke kondisi awal DEMO.
          </p>
        </section>
      </div>
    </div>
  );
};
