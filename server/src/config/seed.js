const bcrypt = require('bcryptjs')
const pool = require('./database')

const seed = async () => {
  const password = await bcrypt.hash('password123', 10)

  await pool.query(`INSERT IGNORE INTO users (nim, nama, email, password, role) VALUES
    ('ADM001', 'Admin Fakultas', 'admin@unusia.ac.id', '${password}', 'admin'),
    ('KPD001', 'Kaprodi FTIK', 'kaprodi@unusia.ac.id', '${password}', 'kaprodi'),
    ('202101001', 'Ahmad Fauzi', 'ahmad@unusia.ac.id', '${password}', 'mahasiswa'),
    ('202101002', 'Siti Nurhaliza', 'siti@unusia.ac.id', '${password}', 'mahasiswa')
  `)

  await pool.query(`INSERT IGNORE INTO jenis_surat (nama_surat, kode_surat, deskripsi) VALUES
    ('Surat Keterangan Aktif Kuliah', 'SKAK', 'Surat keterangan mahasiswa aktif'),
    ('Surat Pengantar Penelitian', 'SPP', 'Surat pengantar untuk penelitian'),
    ('Surat Izin Observasi', 'SIO', 'Surat izin observasi lapangan'),
    ('Surat Magang', 'SMG', 'Surat pengantar magang'),
    ('Surat Keterangan Lulus', 'SKL', 'Surat keterangan lulus'),
    ('Surat Rekomendasi', 'SR', 'Surat rekomendasi akademik')
  `)

  await pool.query(`INSERT IGNORE INTO template_surat (jenis_surat_id, isi_template) VALUES
    (1, 'Yang bertanda tangan di bawah ini, Dekan Fakultas Teknik dan Ilmu Komputer Universitas Nahdlatul Ulama Indonesia, menerangkan bahwa:\n\nNama: {nama}\nNIM: {nim}\n\nAdalah mahasiswa aktif pada Fakultas Teknik dan Ilmu Komputer Universitas Nahdlatul Ulama Indonesia.\n\nSurat keterangan ini dibuat untuk keperluan administrasi yang bersangkutan.'),
    (2, 'Yang bertanda tangan di bawah ini, Dekan Fakultas Teknik dan Ilmu Komputer Universitas Nahdlatul Ulama Indonesia, memberikan izin kepada:\n\nNama: {nama}\nNIM: {nim}\n\nUntuk melaksanakan penelitian dalam rangka penyusunan tugas akhir/skripsi.\n\nDemikian surat pengantar ini dibuat untuk dipergunakan sebagaimana mestinya.')
  `)

  console.log('Seed data inserted successfully')
  process.exit(0)
}

seed().catch(err => {
  console.error('Seed failed:', err)
  process.exit(1)
})
