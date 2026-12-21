import type {
  CalendarEvent,
  Invoice,
  KosSettings,
  Lease,
  PaymentHistory,
  PaymentVerification,
  Room,
  Tenant,
} from '../types/kosmon';

export const DEMO_PROOF_IMAGE = '/src/assets/images/demo_transfer_receipt_1797861836305.jpg';
export const KOSMON_BUILDING_IMAGE = '/src/assets/images/kosmon_building_exterior_1797861838774.jpg';

export const DEMO_SETTINGS: KosSettings = {
  kosName: 'Kos Griya Asri (DEMO)',
  ownerDisplayName: 'Pemilik Kos',
  address: 'Jl. Melati No. 18, Jakarta Selatan (Alamat Contoh)',
  bankName: 'BCA',
  bankAccountNumber: '1234-5678-90',
  bankAccountHolder: 'Nama Pemilik Kos (DEMO)',
  graceDays: 3,
  whatsappAdmin: '0812-0000-0000',
};

export const DEMO_ROOMS: Room[] = [
  { id: 'r-01', code: 'K-01', floor: 1, type: 'Standar', monthlyPrice: 1200000, status: 'terisi', facilities: ['Kasur', 'Lemari', 'Kipas Angin', 'Wi-Fi'], currentTenantName: 'Budi Santoso' },
  { id: 'r-02', code: 'K-02', floor: 1, type: 'Standar', monthlyPrice: 1200000, status: 'terisi', facilities: ['Kasur', 'Lemari', 'Kipas Angin', 'Wi-Fi'], currentTenantName: 'Rina Wijaya' },
  { id: 'r-03', code: 'K-03', floor: 1, type: 'AC + Kamar Mandi Dalam', monthlyPrice: 1650000, status: 'terisi', facilities: ['AC', 'KM Dalam', 'Kasur', 'Meja Kerja'], currentTenantName: 'Dimas Pratama' },
  { id: 'r-04', code: 'K-04', floor: 1, type: 'AC + Kamar Mandi Dalam', monthlyPrice: 1650000, status: 'kosong', facilities: ['AC', 'KM Dalam', 'Kasur', 'Meja Kerja'] },
  { id: 'r-05', code: 'K-05', floor: 1, type: 'AC + Kamar Mandi Dalam', monthlyPrice: 1650000, status: 'terisi', facilities: ['AC', 'KM Dalam', 'Kasur', 'Meja Kerja'], currentTenantName: 'Siti Aminah' },
  { id: 'r-06', code: 'K-06', floor: 1, type: 'Standar', monthlyPrice: 1200000, status: 'perbaikan', facilities: ['Kasur', 'Lemari', 'Kipas Angin', 'Wi-Fi'] },
  { id: 'r-07', code: 'K-07', floor: 2, type: 'AC + Kamar Mandi Dalam', monthlyPrice: 1750000, status: 'terisi', facilities: ['AC', 'KM Dalam', 'Water Heater', 'Wi-Fi'], currentTenantName: 'Arif Rahman' },
  { id: 'r-08', code: 'K-08', floor: 2, type: 'AC + Kamar Mandi Dalam', monthlyPrice: 1750000, status: 'terisi', facilities: ['AC', 'KM Dalam', 'Water Heater', 'Wi-Fi'], currentTenantName: 'Nadia Putri' },
  { id: 'r-09', code: 'K-09', floor: 2, type: 'Eksekutif', monthlyPrice: 2100000, status: 'terisi', facilities: ['AC', 'KM Dalam', 'Kulkas Mini', 'Balkon'], currentTenantName: 'Hendra Gunawan' },
  { id: 'r-10', code: 'K-10', floor: 2, type: 'Eksekutif', monthlyPrice: 2100000, status: 'kosong', facilities: ['AC', 'KM Dalam', 'Kulkas Mini', 'Balkon'] },
  { id: 'r-11', code: 'K-11', floor: 2, type: 'AC + Kamar Mandi Dalam', monthlyPrice: 1750000, status: 'terisi', facilities: ['AC', 'KM Dalam', 'Water Heater', 'Wi-Fi'], currentTenantName: 'Maya Lestari' },
  { id: 'r-12', code: 'K-12', floor: 2, type: 'Eksekutif', monthlyPrice: 2100000, status: 'terisi', facilities: ['AC', 'KM Dalam', 'Kulkas Mini', 'Balkon'], currentTenantName: 'Fajar Nugroho' },
];

export const DEMO_TENANTS: Tenant[] = [
  { id: 't-01', fullName: 'Budi Santoso', phone: '0812-3456-7801', emergencyContact: '0812-9000-1101 (Ibu)', idCardStatus: 'terverifikasi', status: 'aktif', roomCode: 'K-01', checkInDate: '2026-01-05' },
  { id: 't-02', fullName: 'Rina Wijaya', phone: '0813-4567-8902', emergencyContact: '0813-9000-1102 (Kakak)', idCardStatus: 'terverifikasi', status: 'aktif', roomCode: 'K-02', checkInDate: '2026-03-10' },
  { id: 't-03', fullName: 'Dimas Pratama', phone: '0856-7890-1203', emergencyContact: '0856-9000-1103 (Ayah)', idCardStatus: 'terverifikasi', status: 'aktif', roomCode: 'K-03', checkInDate: '2026-02-15' },
  { id: 't-04', fullName: 'Siti Aminah', phone: '0819-2345-6705', emergencyContact: '0819-9000-1105 (Adik)', idCardStatus: 'belum_lengkap', status: 'aktif', roomCode: 'K-05', checkInDate: '2026-06-01', notes: 'Menunggu salinan KTP terbaru' },
  { id: 't-05', fullName: 'Arif Rahman', phone: '0821-3456-7807', emergencyContact: '0821-9000-1107 (Ibu)', idCardStatus: 'terverifikasi', status: 'aktif', roomCode: 'K-07', checkInDate: '2026-05-20' },
  { id: 't-06', fullName: 'Nadia Putri', phone: '0812-8765-4308', emergencyContact: '0812-9000-1108 (Ayah)', idCardStatus: 'terverifikasi', status: 'aktif', roomCode: 'K-08', checkInDate: '2026-04-22' },
  { id: 't-07', fullName: 'Hendra Gunawan', phone: '0811-2233-4409', emergencyContact: '0811-9000-1109 (Istri)', idCardStatus: 'terverifikasi', status: 'aktif', roomCode: 'K-09', checkInDate: '2026-07-05' },
  { id: 't-08', fullName: 'Maya Lestari', phone: '0857-1122-3311', emergencyContact: '0857-9000-1111 (Ibu)', idCardStatus: 'terverifikasi', status: 'aktif', roomCode: 'K-11', checkInDate: '2026-08-25' },
  { id: 't-09', fullName: 'Fajar Nugroho', phone: '0815-6677-8812', emergencyContact: '0815-9000-1112 (Ayah)', idCardStatus: 'terverifikasi', status: 'aktif', roomCode: 'K-12', checkInDate: '2026-09-12' },
];

export const DEMO_LEASES: Lease[] = [
  { id: 'l-01', roomCode: 'K-01', tenantName: 'Budi Santoso', startDate: '2026-01-05', endDate: '2027-01-05', dueDay: 5, monthlyRate: 1200000, depositAmount: 500000, status: 'akan_berakhir' },
  { id: 'l-02', roomCode: 'K-02', tenantName: 'Rina Wijaya', startDate: '2026-03-10', endDate: '2027-03-10', dueDay: 10, monthlyRate: 1200000, depositAmount: 500000, status: 'aktif' },
  { id: 'l-03', roomCode: 'K-03', tenantName: 'Dimas Pratama', startDate: '2026-02-15', endDate: '2027-02-15', dueDay: 15, monthlyRate: 1650000, depositAmount: 750000, status: 'aktif' },
  { id: 'l-04', roomCode: 'K-05', tenantName: 'Siti Aminah', startDate: '2026-06-01', endDate: '2026-12-31', dueDay: 1, monthlyRate: 1650000, depositAmount: 750000, status: 'akan_berakhir' },
  { id: 'l-05', roomCode: 'K-07', tenantName: 'Arif Rahman', startDate: '2026-05-20', endDate: '2027-05-20', dueDay: 20, monthlyRate: 1750000, depositAmount: 750000, status: 'aktif' },
  { id: 'l-06', roomCode: 'K-08', tenantName: 'Nadia Putri', startDate: '2026-04-22', endDate: '2027-04-22', dueDay: 22, monthlyRate: 1750000, depositAmount: 750000, status: 'aktif' },
  { id: 'l-07', roomCode: 'K-09', tenantName: 'Hendra Gunawan', startDate: '2026-07-05', endDate: '2027-07-05', dueDay: 5, monthlyRate: 2100000, depositAmount: 1000000, status: 'aktif' },
  { id: 'l-08', roomCode: 'K-11', tenantName: 'Maya Lestari', startDate: '2026-08-25', endDate: '2027-08-25', dueDay: 25, monthlyRate: 1750000, depositAmount: 750000, status: 'aktif' },
  { id: 'l-09', roomCode: 'K-12', tenantName: 'Fajar Nugroho', startDate: '2026-09-12', endDate: '2027-09-12', dueDay: 12, monthlyRate: 2100000, depositAmount: 1000000, status: 'aktif' },
];

export const DEMO_INVOICES: Invoice[] = [
  { id: 'inv-01', invoiceNumber: 'INV-202612-K01', roomCode: 'K-01', tenantName: 'Budi Santoso', period: 'Desember 2026', amount: 1200000, dueDate: '2026-12-05', status: 'lunas', paymentUploadToken: 'tkn-k01-8x92a' },
  { id: 'inv-02', invoiceNumber: 'INV-202612-K02', roomCode: 'K-02', tenantName: 'Rina Wijaya', period: 'Desember 2026', amount: 1200000, dueDate: '2026-12-10', status: 'lunas', paymentUploadToken: 'tkn-k02-4m19c' },
  { id: 'inv-03', invoiceNumber: 'INV-202612-K03', roomCode: 'K-03', tenantName: 'Dimas Pratama', period: 'Desember 2026', amount: 1650000, dueDate: '2026-12-15', status: 'menunggu_verifikasi', paymentUploadToken: 'tkn-k03-7p41d' },
  { id: 'inv-04', invoiceNumber: 'INV-202612-K05', roomCode: 'K-05', tenantName: 'Siti Aminah', period: 'Desember 2026', amount: 1650000, dueDate: '2026-12-01', status: 'terlambat', paymentUploadToken: 'tkn-k05-2q85f' },
  { id: 'inv-05', invoiceNumber: 'INV-202612-K07', roomCode: 'K-07', tenantName: 'Arif Rahman', period: 'Desember 2026', amount: 1750000, dueDate: '2026-12-20', status: 'menunggu_verifikasi', paymentUploadToken: 'tkn-k07-5r63h' },
  { id: 'inv-06', invoiceNumber: 'INV-202612-K08', roomCode: 'K-08', tenantName: 'Nadia Putri', period: 'Desember 2026', amount: 1750000, dueDate: '2026-12-22', status: 'belum_bayar', paymentUploadToken: 'tkn-k08-9k27j' },
  { id: 'inv-07', invoiceNumber: 'INV-202612-K09', roomCode: 'K-09', tenantName: 'Hendra Gunawan', period: 'Desember 2026', amount: 2100000, dueDate: '2026-12-05', status: 'lunas', paymentUploadToken: 'tkn-k09-1w54k' },
  { id: 'inv-08', invoiceNumber: 'INV-202612-K11', roomCode: 'K-11', tenantName: 'Maya Lestari', period: 'Desember 2026', amount: 1750000, dueDate: '2026-12-25', status: 'belum_bayar', paymentUploadToken: 'tkn-k11-6n38m' },
  { id: 'inv-09', invoiceNumber: 'INV-202612-K12', roomCode: 'K-12', tenantName: 'Fajar Nugroho', period: 'Desember 2026', amount: 2100000, dueDate: '2026-12-12', status: 'lunas', paymentUploadToken: 'tkn-k12-3b76p' },
];

export const DEMO_VERIFICATIONS: PaymentVerification[] = [
  {
    id: 'ver-01',
    invoiceNumber: 'INV-202612-K03',
    roomCode: 'K-03',
    tenantName: 'Dimas Pratama',
    amount: 1650000,
    method: 'Transfer Bank',
    bankInfo: 'BCA · a.n. Dimas Pratama',
    submittedAt: '20 Des 2026 · 14:25',
    proofLabel: 'bukti-transfer-k03-des.jpg (DEMO)',
    proofImageUrl: DEMO_PROOF_IMAGE,
    notes: 'Transfer sewa bulan Desember 2026.',
    status: 'menunggu',
  },
  {
    id: 'ver-02',
    invoiceNumber: 'INV-202612-K07',
    roomCode: 'K-07',
    tenantName: 'Arif Rahman',
    amount: 1750000,
    method: 'Transfer Bank',
    bankInfo: 'Mandiri · a.n. Arif Rahman',
    submittedAt: '21 Des 2026 · 09:10',
    proofLabel: 'struk-mandiri-k07.png (DEMO)',
    proofImageUrl: DEMO_PROOF_IMAGE,
    notes: 'Mohon dicek mutasi rekening pagi ini.',
    status: 'menunggu',
  },
];

export const DEMO_PAYMENTS: PaymentHistory[] = [
  { id: 'pay-01', receiptNumber: 'KWT-202612-001', invoiceNumber: 'INV-202612-K01', roomCode: 'K-01', tenantName: 'Budi Santoso', amount: 1200000, method: 'Transfer Bank', paidAt: '2026-12-04', verifiedBy: 'Owner (DEMO)', notes: 'Diterima di rekening BCA' },
  { id: 'pay-02', receiptNumber: 'KWT-202612-002', invoiceNumber: 'INV-202612-K09', roomCode: 'K-09', tenantName: 'Hendra Gunawan', amount: 2100000, method: 'Transfer Bank', paidAt: '2026-12-05', verifiedBy: 'Owner (DEMO)', notes: 'Lunas tepat waktu' },
  { id: 'pay-03', receiptNumber: 'KWT-202612-003', invoiceNumber: 'INV-202612-K02', roomCode: 'K-02', tenantName: 'Rina Wijaya', amount: 1200000, method: 'Tunai', paidAt: '2026-12-09', verifiedBy: 'Owner (DEMO)', notes: 'Dibayar tunai langsung ke pengelola' },
  { id: 'pay-04', receiptNumber: 'KWT-202612-004', invoiceNumber: 'INV-202612-K12', roomCode: 'K-12', tenantName: 'Fajar Nugroho', amount: 2100000, method: 'Transfer Bank', paidAt: '2026-12-11', verifiedBy: 'Owner (DEMO)', notes: 'Diterima di rekening BCA' },
];

export const DEMO_CALENDAR_EVENTS: CalendarEvent[] = [
  { id: 'cal-01', date: '2026-12-01', type: 'terlambat', roomCode: 'K-05', tenantName: 'Siti Aminah', title: 'Jatuh tempo terlambat (K-05)', amount: 1650000 },
  { id: 'cal-02', date: '2026-12-15', type: 'jatuh_tempo', roomCode: 'K-03', tenantName: 'Dimas Pratama', title: 'Jatuh tempo sewa (K-03)', amount: 1650000 },
  { id: 'cal-03', date: '2026-12-20', type: 'jatuh_tempo', roomCode: 'K-07', tenantName: 'Arif Rahman', title: 'Jatuh tempo sewa (K-07)', amount: 1750000 },
  { id: 'cal-04', date: '2026-12-22', type: 'jatuh_tempo', roomCode: 'K-08', tenantName: 'Nadia Putri', title: 'Jatuh tempo sewa (K-08)', amount: 1750000 },
  { id: 'cal-05', date: '2026-12-25', type: 'jatuh_tempo', roomCode: 'K-11', tenantName: 'Maya Lestari', title: 'Jatuh tempo sewa (K-11)', amount: 1750000 },
  { id: 'cal-06', date: '2026-12-31', type: 'keluar', roomCode: 'K-05', tenantName: 'Siti Aminah', title: 'Akhir masa sewa / keluar (K-05)' },
  { id: 'cal-07', date: '2027-01-05', type: 'keluar', roomCode: 'K-01', tenantName: 'Budi Santoso', title: 'Kontrak berakhir / keluar (K-01)' },
  { id: 'cal-08', date: '2027-01-10', type: 'jatuh_tempo', roomCode: 'K-02', tenantName: 'Rina Wijaya', title: 'Jatuh tempo sewa (K-02)', amount: 1200000 },
  { id: 'cal-09', date: '2027-01-12', type: 'jatuh_tempo', roomCode: 'K-12', tenantName: 'Fajar Nugroho', title: 'Jatuh tempo sewa (K-12)', amount: 2100000 },
];
