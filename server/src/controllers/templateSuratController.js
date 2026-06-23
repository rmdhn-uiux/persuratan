const templateSuratModel = require('../models/templateSuratModel')

const templateSuratController = {
  getAll: async (req, res, next) => {
    try {
      const data = await templateSuratModel.findAll()
      res.json({ data })
    } catch (error) {
      next(error)
    }
  },

  getByJenisSurat: async (req, res, next) => {
    try {
      const data = await templateSuratModel.findByJenisSuratId(req.params.jenis_surat_id)
      if (!data) return res.status(404).json({ message: 'Template tidak ditemukan' })
      res.json({ data })
    } catch (error) {
      next(error)
    }
  },

  upsert: async (req, res, next) => {
    try {
      const { jenis_surat_id, isi_template } = req.body
      if (!jenis_surat_id || !isi_template) {
        return res.status(400).json({ message: 'Jenis surat dan isi template harus diisi' })
      }
      const id = await templateSuratModel.upsert({ jenis_surat_id, isi_template })
      res.json({ message: 'Template berhasil disimpan', data: { id } })
    } catch (error) {
      next(error)
    }
  },

  delete: async (req, res, next) => {
    try {
      await templateSuratModel.delete(req.params.jenis_surat_id)
      res.json({ message: 'Template berhasil dihapus' })
    } catch (error) {
      next(error)
    }
  }
}

module.exports = templateSuratController
