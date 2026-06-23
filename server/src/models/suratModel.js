const pool = require('../config/database')

const suratModel = {
  findByPengajuanId: async (pengajuan_id) => {
    const [rows] = await pool.query('SELECT * FROM surat WHERE pengajuan_id = ?', [pengajuan_id])
    return rows[0]
  },

  create: async ({ pengajuan_id, pdf_path, qr_code_path }) => {
    const [result] = await pool.query(
      'INSERT INTO surat (pengajuan_id, pdf_path, qr_code_path) VALUES (?, ?, ?)',
      [pengajuan_id, pdf_path, qr_code_path]
    )
    return result.insertId
  },

  findAll: async () => {
    const [rows] = await pool.query(`
      SELECT s.*, p.nomor_surat, p.status, u.nama as user_nama, u.nim, js.nama_surat
      FROM surat s
      JOIN pengajuan_surat p ON s.pengajuan_id = p.id
      JOIN users u ON p.user_id = u.id
      JOIN jenis_surat js ON p.jenis_surat_id = js.id
      ORDER BY s.created_at DESC
    `)
    return rows
  }
}

module.exports = suratModel
