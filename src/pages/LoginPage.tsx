import React, { useState } from 'react';
import { Building2, Lock, Mail, ShieldCheck, ArrowRight } from 'lucide-react';
import { KOSMON_BUILDING_IMAGE } from '../data/demoData';

interface LoginPageProps {
  onLoginDemo: (email: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginDemo }) => {
  const [email, setEmail] = useState('owner@kosmon.demo');
  const [password, setPassword] = useState('demo-kosmon');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setError('Masukkan alamat email owner yang valid untuk melanjutkan pratinjau DEMO.');
      return;
    }
    if (password.trim().length < 4) {
      setError('Kata sandi contoh minimal 4 karakter.');
      return;
    }
    setError('');
    onLoginDemo(trimmed);
  };

  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-12">
      {/* Panel kiri: foto arsitektur kos modern */}
      <div className="relative hidden overflow-hidden bg-slate-900 lg:col-span-6 lg:flex lg:flex-col lg:justify-between xl:col-span-7">
        <img
          src={KOSMON_BUILDING_IMAGE}
          alt="Fasad bangunan kos modern dua lantai dengan balkon minimalis"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/45 to-slate-950/35"
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center gap-2.5 p-10">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur-xs">
            <Building2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-white">
            KOSMON
          </span>
        </div>

        <div className="relative z-10 max-w-xl p-10">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-white text-balance xl:text-4xl">
            Kelola 12 kamar kos dari jarak jauh dengan rapi dan terukur.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-200">
            Pantau hunian kamar K-01 sampai K-12, terbitkan tagihan bulanan, bagikan tautan aman untuk unggah bukti transfer, dan verifikasi setiap pembayaran secara manual dari laptop maupun HP.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/20 pt-5 text-xs text-slate-200">
            <span className="tabular-nums">12 Kamar (K-01 – K-12)</span>
            <span aria-hidden="true">·</span>
            <span>Login Khusus Pemilik</span>
            <span aria-hidden="true">·</span>
            <span>Verifikasi Pembayaran Manual</span>
          </div>
        </div>
      </div>

      {/* Panel kanan: form login khusus owner */}
      <div className="flex min-h-screen flex-col justify-center px-5 py-10 sm:px-10 lg:col-span-6 xl:col-span-5">
        <div className="mx-auto w-full max-w-sm">
          {/* Brand mobile */}
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              KOSMON
            </span>
          </div>

          <div>
            <p className="font-mono text-xs font-medium text-amber-800">
              PORTAL OWNER · MODE DEMO
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
              Masuk ke Panel Pemilik Kos
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Autentikasi Supabase belum dihubungkan. Gunakan tombol di bawah untuk membuka pratinjau operasional dengan data contoh di memori.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label
                htmlFor="owner-email"
                className="mb-1.5 block text-xs font-medium text-slate-700"
              >
                Email Owner
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="owner-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="owner@kosmon.demo"
                  className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 transition-colors focus:border-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/15"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="owner-password"
                className="mb-1.5 block text-xs font-medium text-slate-700"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="owner-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 transition-colors focus:border-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/15"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs font-medium text-rose-700" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              <span>Masuk ke Dashboard (DEMO)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <div className="mt-8 border-t border-slate-200 pt-5">
            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                aria-hidden="true"
              />
              <p>
                Akses login hanya tersedia untuk pemilik kos. Penyewa tidak memiliki akun dan mengirim bukti transfer melalui tautan khusus ber-token yang aman.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
