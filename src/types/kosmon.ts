export type MenuId =
  | 'dashboard'
  | 'rooms'
  | 'tenants'
  | 'leases'
  | 'invoices'
  | 'verifications'
  | 'payments'
  | 'calendar'
  | 'reports'
  | 'settings';

export type RoomStatus = 'terisi' | 'kosong' | 'perbaikan';

export type RoomType = 'Standar' | 'AC + Kamar Mandi Dalam' | 'Eksekutif';

export interface Room {
  id: string;
  code: string; // K-01 s.d. K-12
  floor: number;
  type: RoomType;
  monthlyPrice: number;
  status: RoomStatus;
  facilities: string[];
  currentTenantName?: string;
}

export interface Tenant {
  id: string;
  fullName: string;
  phone: string;
  emergencyContact: string;
  idCardStatus: 'terverifikasi' | 'belum_lengkap';
  status: 'aktif' | 'keluar';
  roomCode?: string;
  checkInDate?: string;
  notes?: string;
}

export interface Lease {
  id: string;
  roomCode: string;
  tenantName: string;
  startDate: string;
  endDate: string;
  dueDay: number;
  monthlyRate: number;
  depositAmount: number;
  status: 'aktif' | 'akan_berakhir' | 'selesai';
}

export type InvoiceStatus =
  | 'lunas'
  | 'menunggu_verifikasi'
  | 'belum_bayar'
  | 'terlambat';

export interface Invoice {
  id: string;
  invoiceNumber: string;
  roomCode: string;
  tenantName: string;
  period: string;
  amount: number;
  dueDate: string;
  status: InvoiceStatus;
  paymentUploadToken: string; // Token tautan khusus untuk unggah bukti tanpa login penyewa
}

export type VerificationStatus = 'menunggu' | 'disetujui' | 'ditolak';

export interface PaymentVerification {
  id: string;
  invoiceNumber: string;
  roomCode: string;
  tenantName: string;
  amount: number;
  method: 'Transfer Bank' | 'Tunai';
  bankInfo?: string;
  submittedAt: string;
  proofLabel: string;
  proofImageUrl?: string;
  notes?: string;
  status: VerificationStatus;
}

export interface PaymentHistory {
  id: string;
  receiptNumber: string;
  invoiceNumber: string;
  roomCode: string;
  tenantName: string;
  amount: number;
  method: 'Transfer Bank' | 'Tunai';
  paidAt: string;
  verifiedBy: string;
  notes?: string;
}

export interface CalendarEvent {
  id: string;
  date: string;
  type: 'jatuh_tempo' | 'keluar' | 'terlambat';
  roomCode: string;
  tenantName: string;
  title: string;
  amount?: number;
}

export interface KosSettings {
  kosName: string;
  ownerDisplayName: string;
  address: string;
  bankName: string;
  bankAccountNumber: string;
  bankAccountHolder: string;
  graceDays: number;
  whatsappAdmin: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  title: string;
  description?: string;
}
