const pool = require('../config/database')

const jenisSuratModel = {
  findAll: async () => {
    const [rows] = await pool.query('SELECT * FROM jenis_surat ORDER BY nama_surat ASC')
    return rows
  },

  findById: async (id) => {
    const [rows] = await pool.query('SELECT * FROM jenis_surat WHERE id = ?', [id])
    return rows[0]
  },

  create: async ({ nama_surat, kode_surat, deskripsi }) => {
    const [result] = await pool.query(
      'INSERT INTO jenis_surat (nama_surat, kode_surat, deskripsi) VALUES (?, ?, ?)',
      [nama_surat, kode_surat, deskripsi]
    )
    return result.insertId
  },

  update: async (id, data) => {
    const keys = Object.keys(data)
    const values = Object.values(data)
    const setClause = keys.map(key => `${key} = ?`).join(', ')
    await pool.query(`UPDATE jenis_surat SET ${setClause} WHERE id = ?`, [...values, id])
  },

  delete: async (id) => {
    await pool.query('DELETE FROM jenis_surat WHERE id = ?', [id])
  }
}

module.exports = jenisSuratModel
