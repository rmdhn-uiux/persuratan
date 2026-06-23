# Sistem Persuratan Otomatis FTIK UNUSIA

Aplikasi web fullstack untuk pengelolaan surat elektronik di Fakultas Teknik dan Ilmu Komputer Universitas Nahdlatul Ulama Indonesia. Dibangun menggunakan **React.js**, **Tailwind CSS**, **Node.js**, **Express.js**, dan **MySQL**.

---

## Fitur

### Mahasiswa
- Login menggunakan NIM dan password
- Dashboard statistik pengajuan
- Mengajukan berbagai jenis surat (6 jenis surat)
- Upload dokumen persyaratan (PDF/JPG/PNG)
- Melihat status dan riwayat pengajuan
- Download surat hasil approve dalam format PDF
- Validasi surat via QR Code

### Admin Fakultas
- Dashboard statistik keseluruhan
- Verifikasi berkas pengajuan
- Approve atau reject pengajuan
- Kelola data mahasiswa (CRUD)
- Kelola jenis surat (CRUD)
- Kelola template surat dengan variabel dinamis
- Generate nomor surat otomatis
- Arsip surat yang sudah selesai
- Audit trail aktivitas

### Kaprodi / Dekan
- Dashboard statistik
- Melihat pengajuan yang sudah diverifikasi admin
- Menyetujui atau menolak surat
- Generate PDF dan QR Code otomatis

---

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Frontend | React.js, Tailwind CSS, React Router, Axios |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Autentikasi | JWT + Bcrypt |
| File Upload | Multer |
| PDF | PDFKit |
| QR Code | qrcode |

---

## Struktur Database

```
users
  ├── id (PK)
  ├── nim (UNIQUE)
  ├── nama
  ├── email (UNIQUE)
  ├── password (bcrypt)
  └── role (mahasiswa | admin | kaprodi)

jenis_surat
  ├── id (PK)
  ├── nama_surat
  ├── kode_surat (UNIQUE)
  └── deskripsi

pengajuan_surat
  ├── id (PK)
  ├── user_id (FK -> users)
  ├── jenis_surat_id (FK -> jenis_surat)
  ├── nomor_surat (UNIQUE)
  ├── status (diajukan | diverifikasi | disetujui | ditolak | selesai)
  ├── alasan_penolakan
  ├── tanggal_pengajuan
  └── tanggal_selesai

persyaratan
  ├── id (PK)
  ├── pengajuan_id (FK -> pengajuan_surat)
  ├── nama_file
  └── path_file

persetujuan
  ├── id (PK)
  ├── pengajuan_id (FK -> pengajuan_surat)
  ├── approver_id (FK -> users)
  ├── status (diverifikasi | disetujui | ditolak)
  ├── catatan
  └── tanggal_persetujuan

template_surat
  ├── id (PK)
  ├── jenis_surat_id (FK -> jenis_surat, UNIQUE)
  └── isi_template

surat
  ├── id (PK)
  ├── pengajuan_id (FK -> pengajuan_surat, UNIQUE)
  ├── pdf_path
  ├── qr_code_path
  └── created_at

activity_logs
  ├── id (PK)
  ├── user_id (FK -> users)
  ├── aktivitas
  └── created_at
```

## ERD

```
┌─────────┐       ┌──────────────────┐       ┌──────────────┐
│  users  │1──N→│ pengajuan_surat  │N──1→│ jenis_surat  │
└─────────┘       └──────────────────┘       └──────────────┘
     │                    │                        │
     │                    │                        │
     1                    │                        1
     │                    │                        │
     │                    │                        │
     │    ┌───────────────┤                        │
     │    │               │                        │
     │    │               │                        │
     │    ▼               ▼                        │
     │  ┌──────────┐  ┌──────────┐                │
     │  │persyaratan│  │persetujuan│               │
     │  └──────────┘  └──────────┘                │
     │                                            │
     │                                            │
     ▼                                            ▼
  ┌──────────────────┐                    ┌──────────────┐
  │  activity_logs   │                    │template_surat│
  └──────────────────┘                    └──────────────┘
     │
     │
     ▼
  ┌────────┐
  │  surat │
  └────────┘
```

---

## API Endpoints

### Autentikasi
| Method | Endpoint | Deskripsi | Akses |
|--------|----------|-----------|-------|
| POST | `/api/auth/login` | Login pengguna | Publik |
| POST | `/api/auth/register` | Registrasi pengguna | Publik |
| GET | `/api/auth/me` | Data user saat ini | Authenticated |

### Pengajuan Surat
| Method | Endpoint | Deskripsi | Akses |
|--------|----------|-----------|-------|
| GET | `/api/pengajuan` | List pengajuan | Authenticated |
| GET | `/api/pengajuan/:id` | Detail pengajuan | Authenticated |
| POST | `/api/pengajuan` | Buat pengajuan baru | Mahasiswa |
| PUT | `/api/pengajuan/:id/verify` | Verifikasi pengajuan | Admin |
| PUT | `/api/pengajuan/:id/approve` | Setujui surat | Kaprodi |
| PUT | `/api/pengajuan/:id/reject` | Tolak pengajuan | Admin/Kaprodi |
| GET | `/api/pengajuan/:id/download` | Download PDF surat | Authenticated |

### Jenis Surat
| Method | Endpoint | Deskripsi | Akses |
|--------|----------|-----------|-------|
| GET | `/api/jenis-surat` | List jenis surat | Publik |
| POST | `/api/jenis-surat` | Tambah jenis surat | Admin |
| PUT | `/api/jenis-surat/:id` | Edit jenis surat | Admin |
| DELETE | `/api/jenis-surat/:id` | Hapus jenis surat | Admin |

### Template Surat
| Method | Endpoint | Deskripsi | Akses |
|--------|----------|-----------|-------|
| GET | `/api/template-surat` | List semua template | Admin |
| GET | `/api/template-surat/:jenis_surat_id` | Template by jenis | Authenticated |
| POST | `/api/template-surat` | Simpan template | Admin |

### Manajemen User
| Method | Endpoint | Deskripsi | Akses |
|--------|----------|-----------|-------|
| GET | `/api/users` | List users | Admin |
| POST | `/api/users` | Tambah user | Admin |
| PUT | `/api/users/:id` | Edit user | Admin |
| DELETE | `/api/users/:id` | Hapus user | Admin |

### Dashboard
| Method | Endpoint | Deskripsi | Akses |
|--------|----------|-----------|-------|
| GET | `/api/dashboard/stats` | Statistik dashboard | Authenticated |
| GET | `/api/dashboard/activity-logs` | Activity logs | Authenticated |

### Surat & Validasi
| Method | Endpoint | Deskripsi | Akses |
|--------|----------|-----------|-------|
| GET | `/api/surat` | Arsip surat | Admin |
| GET | `/api/surat/validasi/:pengajuan_id` | Validasi QR Code | Publik |

---

## Flow Bisnis

```
Mahasiswa Login
     │
     ▼
Pilih Jenis Surat
     │
     ▼
Isi Formulir + Upload Persyaratan
     │
     ▼
Submit Pengajuan (status: diajukan)
     │
     ▼
Admin Verifikasi Berkas
     │
     ├── Verifikasi Gagal → Ditolak (status: ditolak)
     │
     └── Verifikasi Berhasil → Diverifikasi (status: diverifikasi)
              │
              ▼
     Kaprodi Menyetujui
              │
              ├── Ditolak (status: ditolak)
              │
              └── Disetujui
                       │
                       ▼
              Generate Nomor Surat
                       │
                       ▼
              Generate PDF + QR Code
                       │
                       ▼
              Selesai (status: selesai)
                       │
                       ▼
              Mahasiswa Download PDF
```

---

## Instalasi

### Prasyarat
- Node.js v16+
- MySQL 5.7+ / MariaDB 10.3+
- npm atau yarn

### Langkah Instalasi

1. **Clone repositori**
   ```bash
   git clone <repo-url>
   cd sistem-persuratan
   ```

2. **Setup Database**
   ```bash
   mysql -u root -p < database/schema.sql
   ```
   Atau jalankan migrasi otomatis:
   ```bash
   cd server
   npm run migrate
   npm run seed
   ```

3. **Konfigurasi Backend**
   ```bash
   cd server
   cp .env .env  # edit sesuai konfigurasi database
   npm install
   npm run dev   # server berjalan di port 5000
   ```

4. **Konfigurasi Frontend**
   ```bash
   cd client
   npm install
   npm start     # client berjalan di port 3000
   ```

5. **Akses Aplikasi**
   - Buka `http://localhost:3000`
   - Login menggunakan akun demo yang telah di-seed

### Akun Demo

| Role | NIM | Password |
|------|-----|----------|
| Admin | ADM001 | password123 |
| Kaprodi | KPD001 | password123 |
| Mahasiswa | 202101001 | password123 |
| Mahasiswa | 202101002 | password123 |

---

## Struktur Folder

```
├── client/                    # Frontend React.js
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── layout/        # Sidebar, MainLayout
│       │   └── ui/            # StatCard
│       ├── context/           # AuthContext
│       ├── pages/
│       │   ├── auth/          # LoginPage
│       │   ├── mahasiswa/     # Dashboard, BuatPengajuan, Riwayat
│       │   ├── admin/         # Dashboard, Verifikasi, Kelola, Arsip
│       │   └── kaprodi/       # Dashboard, Persetujuan
│       ├── routes/            # ProtectedRoute
│       ├── services/          # API service (axios)
│       └── App.js
├── server/                    # Backend Express.js
│   └── src/
│       ├── config/            # Database, migrasi, seed
│       ├── controllers/       # Route handlers
│       ├── middlewares/       # Auth, upload, error handler
│       ├── models/            # Database models
│       ├── routes/            # Express routes
│       ├── services/          # Business logic
│       └── index.js           # Entry point
├── database/
│   └── schema.sql             # SQL schema
├── uploads/                   # Uploaded files
├── generated-pdf/             # Generated PDF files
├── generated-qrcode/          # Generated QR Code images
└── README.md
```

---

## Keamanan

- Password di-hash menggunakan bcryptjs
- Autentikasi menggunakan JWT (JSON Web Token)
- Role-Based Access Control (RBAC) untuk setiap endpoint
- File upload difilter berdasarkan tipe (PDF, JPG, PNG)
- Batas ukuran file upload (5MB)
- Error handling terpusat
- Audit trail untuk setiap aktivitas penting
- Validasi input di sisi server
- Proteksi terhadap SQL Injection (parameterized queries)
# persuratan
