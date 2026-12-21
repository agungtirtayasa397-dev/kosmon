/**
 * Kerangka konfigurasi Supabase untuk tahap integrasi berikutnya.
 * Pada Tahap 1 ini, aplikasi sengaja TIDAK menghubungkan Supabase Auth,
 * Database PostgreSQL, maupun Supabase Storage.
 *
 * Saat masuk Tahap 2 (Integrasi Backend & Cloudflare Pages):
 * 1. Pasang paket `@supabase/supabase-js`.
 * 2. Isi environment variable `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
 * 3. Aktifkan Row Level Security (RLS) agar data penyewa hanya dapat diakses owner.
 */

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('MY_') &&
    !supabaseAnonKey.includes('MY_')
);

export const supabaseStatus = {
  database: isSupabaseConfigured ? 'siap_dihubungkan' : 'belum_terhubung',
  auth: 'mode_demo',
  storage: 'belum_terhubung',
  deploymentTarget: 'Cloudflare Pages',
} as const;
