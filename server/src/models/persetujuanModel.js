const pool = require('../config/database')

const persetujuanModel = {
  findByPengajuanId: async (pengajuan_id) => {
    const [rows] = await pool.query(`
      SELECT ps.*, u.nama as approver_nama, u.role
      FROM persetujuan ps
      JOIN users u ON ps.approver_id = u.id
      WHERE ps.pengajuan_id = ?
      ORDER BY ps.tanggal_persetujuan ASC
    `, [pengajuan_id])
    return rows
  },

  create: async ({ pengajuan_id, approver_id, status, catatan }) => {
    const [result] = await pool.query(
      'INSERT INTO persetujuan (pengajuan_id, approver_id, status, catatan) VALUES (?, ?, ?, ?)',
      [pengajuan_id, approver_id, status, catatan]
    )
    return result.insertId
  }
}

module.exports = persetujuanModel
