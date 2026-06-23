-- ============================================
-- Database: db_persuratan
-- Sistem Persuratan Otomatis FTIK UNUSIA
-- ============================================

CREATE DATABASE IF NOT EXISTS db_persuratan;
USE db_persuratan;

-- Tabel Users
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nim VARCHAR(20) UNIQUE,
  nama VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('mahasiswa', 'admin', 'kaprodi') NOT NULL DEFAULT 'mahasiswa',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel Jenis Surat
CREATE TABLE IF NOT EXISTS jenis_surat (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_surat VARCHAR(255) NOT NULL,
  kode_surat VARCHAR(20) NOT NULL UNIQUE,
  deskripsi TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel Pengajuan Surat
CREATE TABLE IF NOT EXISTS pengajuan_surat (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  jenis_surat_id INT NOT NULL,
  nomor_surat VARCHAR(100) UNIQUE,
  status ENUM('diajukan', 'diverifikasi', 'disetujui', 'ditolak', 'selesai') DEFAULT 'diajukan',
  alasan_penolakan TEXT,
  tanggal_pengajuan TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  tanggal_selesai TIMESTAMP NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (jenis_surat_id) REFERENCES jenis_surat(id) ON DELETE CASCADE
);

-- Tabel Persyaratan
CREATE TABLE IF NOT EXISTS persyaratan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pengajuan_id INT NOT NULL,
  nama_file VARCHAR(255) NOT NULL,
  path_file VARCHAR(255) NOT NULL,
  FOREIGN KEY (pengajuan_id) REFERENCES pengajuan_surat(id) ON DELETE CASCADE
);

-- Tabel Persetujuan
CREATE TABLE IF NOT EXISTS persetujuan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pengajuan_id INT NOT NULL,
  approver_id INT NOT NULL,
  status ENUM('diverifikasi', 'disetujui', 'ditolak') NOT NULL,
  catatan TEXT,
  tanggal_persetujuan TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (pengajuan_id) REFERENCES pengajuan_surat(id) ON DELETE CASCADE,
  FOREIGN KEY (approver_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Tabel Template Surat
CREATE TABLE IF NOT EXISTS template_surat (
  id INT AUTO_INCREMENT PRIMARY KEY,
  jenis_surat_id INT NOT NULL UNIQUE,
  isi_template TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (jenis_surat_id) REFERENCES jenis_surat(id) ON DELETE CASCADE
);

-- Tabel Surat (hasil generate)
CREATE TABLE IF NOT EXISTS surat (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pengajuan_id INT NOT NULL UNIQUE,
  pdf_path VARCHAR(255) NOT NULL,
  qr_code_path VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (pengajuan_id) REFERENCES pengajuan_surat(id) ON DELETE CASCADE
);

-- Tabel Activity Logs
CREATE TABLE IF NOT EXISTS activity_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  aktivitas TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX idx_pengajuan_user ON pengajuan_surat(user_id);
CREATE INDEX idx_pengajuan_status ON pengajuan_surat(status);
CREATE INDEX idx_pengajuan_jenis ON pengajuan_surat(jenis_surat_id);
CREATE INDEX idx_persetujuan_pengajuan ON persetujuan(pengajuan_id);
CREATE INDEX idx_activity_user ON activity_logs(user_id);
CREATE INDEX idx_activity_created ON activity_logs(created_at);
