const pool = require('../config/database')

const pengajuanModel = {
  findAll: async (filters = {}) => {
    let query = `
      SELECT p.*, u.nama as user_nama, u.nim, js.nama_surat, js.kode_surat
      FROM pengajuan_surat p
      JOIN users u ON p.user_id = u.id
      JOIN jenis_surat js ON p.jenis_surat_id = js.id
    `
    const conditions = []
    const params = []

    if (filters.user_id) {
      conditions.push('p.user_id = ?')
      params.push(filters.user_id)
    }
    if (filters.status) {
      conditions.push('p.status = ?')
      params.push(filters.status)
    }
    if (filters.jenis_surat_id) {
      conditions.push('p.jenis_surat_id = ?')
      params.push(filters.jenis_surat_id)
    }

    if (conditions.length) {
      query += ' WHERE ' + conditions.join(' AND ')
    }
    query += ' ORDER BY p.tanggal_pengajuan DESC'

    const [rows] = await pool.query(query, params)
    return rows
  },

  findById: async (id) => {
    const [rows] = await pool.query(`
      SELECT p.*, u.nama as user_nama, u.nim, u.email, js.nama_surat, js.kode_surat
      FROM pengajuan_surat p
      JOIN users u ON p.user_id = u.id
      JOIN jenis_surat js ON p.jenis_surat_id = js.id
      WHERE p.id = ?
    `, [id])
    return rows[0]
  },

  create: async ({ user_id, jenis_surat_id }) => {
    const [result] = await pool.query(
      'INSERT INTO pengajuan_surat (user_id, jenis_surat_id) VALUES (?, ?)',
      [user_id, jenis_surat_id]
    )
    return result.insertId
  },

  updateStatus: async (id, status, alasan_penolakan = null) => {
    const params = [status]
    let query = 'UPDATE pengajuan_surat SET status = ?'

    if (status === 'selesai') {
      query += ', tanggal_selesai = NOW()'
    }
    if (alasan_penolakan) {
      query += ', alasan_penolakan = ?'
      params.push(alasan_penolakan)
    }

    query += ' WHERE id = ?'
    params.push(id)
    await pool.query(query, params)
  },

  updateNomorSurat: async (id, nomor_surat) => {
    await pool.query(
      'UPDATE pengajuan_surat SET nomor_surat = ? WHERE id = ?',
      [nomor_surat, id]
    )
  },

  countByStatus: async () => {
    const [rows] = await pool.query(
      'SELECT status, COUNT(*) as count FROM pengajuan_surat GROUP BY status'
    )
    return rows
  },

  countByMonth: async () => {
    const [rows] = await pool.query(`
      SELECT DATE_FORMAT(tanggal_pengajuan, '%Y-%m') as bulan, COUNT(*) as count
      FROM pengajuan_surat
      GROUP BY DATE_FORMAT(tanggal_pengajuan, '%Y-%m')
      ORDER BY bulan DESC
      LIMIT 12
    `)
    return rows
  }
}

module.exports = pengajuanModel
