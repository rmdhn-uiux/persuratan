const pool = require('../config/database')

const persyaratanModel = {
  findByPengajuanId: async (pengajuan_id) => {
    const [rows] = await pool.query('SELECT * FROM persyaratan WHERE pengajuan_id = ?', [pengajuan_id])
    return rows
  },

  create: async ({ pengajuan_id, nama_file, path_file }) => {
    const [result] = await pool.query(
      'INSERT INTO persyaratan (pengajuan_id, nama_file, path_file) VALUES (?, ?, ?)',
      [pengajuan_id, nama_file, path_file]
    )
    return result.insertId
  },

  delete: async (id) => {
    const [row] = await pool.query('SELECT * FROM persyaratan WHERE id = ?', [id])
    await pool.query('DELETE FROM persyaratan WHERE id = ?', [id])
    return row[0]
  }
}

module.exports = persyaratanModel
