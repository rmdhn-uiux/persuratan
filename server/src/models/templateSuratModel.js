const pool = require('../config/database')

const templateSuratModel = {
  findByJenisSuratId: async (jenis_surat_id) => {
    const [rows] = await pool.query('SELECT * FROM template_surat WHERE jenis_surat_id = ?', [jenis_surat_id])
    return rows[0]
  },

  findAll: async () => {
    const [rows] = await pool.query(`
      SELECT ts.*, js.nama_surat, js.kode_surat
      FROM template_surat ts
      JOIN jenis_surat js ON ts.jenis_surat_id = js.id
    `)
    return rows
  },

  upsert: async ({ jenis_surat_id, isi_template }) => {
    const existing = await templateSuratModel.findByJenisSuratId(jenis_surat_id)
    if (existing) {
      await pool.query('UPDATE template_surat SET isi_template = ? WHERE jenis_surat_id = ?',
        [isi_template, jenis_surat_id])
      return existing.id
    }
    const [result] = await pool.query(
      'INSERT INTO template_surat (jenis_surat_id, isi_template) VALUES (?, ?)',
      [jenis_surat_id, isi_template]
    )
    return result.insertId
  },

  delete: async (jenis_surat_id) => {
    await pool.query('DELETE FROM template_surat WHERE jenis_surat_id = ?', [jenis_surat_id])
  }
}

module.exports = templateSuratModel
