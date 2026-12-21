import {
  LayoutDashboard,
  DoorClosed,
  Users,
  FileText,
  Receipt,
  ShieldCheck,
  History,
  CalendarDays,
  BarChart3,
  Settings,
  type LucideIcon,
} from 'lucide-react';
import type { MenuId } from '../types/kosmon';

export interface NavItem {
  id: MenuId;
  label: string;
  shortLabel: string;
  description: string;
  icon: LucideIcon;
  section: 'operasional' | 'keuangan' | 'sistem';
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard Utama',
    shortLabel: 'Dashboard',
    description: 'Ringkasan okupansi 12 kamar, pemasukan, dan antrean verifikasi.',
    icon: LayoutDashboard,
    section: 'operasional',
  },
  {
    id: 'rooms',
    label: 'Manajemen Kamar',
    shortLabel: 'Kamar',
    description: 'Daftar dan status ketersediaan kamar K-01 sampai K-12.',
    icon: DoorClosed,
    section: 'operasional',
  },
  {
    id: 'tenants',
    label: 'Data Penyewa',
    shortLabel: 'Penyewa',
    description: 'Arsip pribadi penyewa yang hanya dapat diakses pemilik kos.',
    icon: Users,
    section: 'operasional',
  },
  {
    id: 'leases',
    label: 'Manajemen Penyewaan',
    shortLabel: 'Sewa',
    description: 'Kontrak sewa aktif, tanggal jatuh tempo, dan deposit kamar.',
    icon: FileText,
    section: 'operasional',
  },
  {
    id: 'invoices',
    label: 'Manajemen Tagihan',
    shortLabel: 'Tagihan',
    description: 'Tagihan sewa bulanan dan tautan aman unggah bukti bayar.',
    icon: Receipt,
    section: 'keuangan',
  },
  {
    id: 'verifications',
    label: 'Verifikasi Pembayaran',
    shortLabel: 'Verifikasi',
    description: 'Pemeriksaan manual bukti transfer bank dan pembayaran tunai.',
    icon: ShieldCheck,
    section: 'keuangan',
  },
  {
    id: 'payments',
    label: 'Riwayat Pembayaran',
    shortLabel: 'Riwayat',
    description: 'Arsip kwitansi dan pembayaran yang telah disetujui owner.',
    icon: History,
    section: 'keuangan',
  },
  {
    id: 'calendar',
    label: 'Kalender Jatuh Tempo',
    shortLabel: 'Kalender',
    description: 'Jadwal jatuh tempo sewa bulanan dan tanggal keluar penyewa.',
    icon: CalendarDays,
    section: 'keuangan',
  },
  {
    id: 'reports',
    label: 'Laporan Pendapatan',
    shortLabel: 'Laporan',
    description: 'Rekapitulasi pemasukan bulanan dan tunggakan kos.',
    icon: BarChart3,
    section: 'sistem',
  },
  {
    id: 'settings',
    label: 'Pengaturan Aplikasi',
    shortLabel: 'Pengaturan',
    description: 'Profil properti, rekening transfer manual, dan status sistem.',
    icon: Settings,
    section: 'sistem',
  },
];
