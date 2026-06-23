const jenisSuratModel = require('../models/jenisSuratModel')

const jenisSuratController = {
  getAll: async (req, res, next) => {
    try {
      const data = await jenisSuratModel.findAll()
      res.json({ data })
    } catch (error) {
      next(error)
    }
  },

  getById: async (req, res, next) => {
    try {
      const data = await jenisSuratModel.findById(req.params.id)
      if (!data) return res.status(404).json({ message: 'Jenis surat tidak ditemukan' })
      res.json({ data })
    } catch (error) {
      next(error)
    }
  },

  create: async (req, res, next) => {
    try {
      const { nama_surat, kode_surat, deskripsi } = req.body
      if (!nama_surat || !kode_surat) {
        return res.status(400).json({ message: 'Nama dan kode surat harus diisi' })
      }
      const id = await jenisSuratModel.create({ nama_surat, kode_surat, deskripsi })
      res.status(201).json({ message: 'Jenis surat berhasil ditambahkan', data: { id } })
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ message: 'Kode surat sudah digunakan' })
      }
      next(error)
    }
  },

  update: async (req, res, next) => {
    try {
      const existing = await jenisSuratModel.findById(req.params.id)
      if (!existing) return res.status(404).json({ message: 'Jenis surat tidak ditemukan' })
      await jenisSuratModel.update(req.params.id, req.body)
      res.json({ message: 'Jenis surat berhasil diperbarui' })
    } catch (error) {
      next(error)
    }
  },

  delete: async (req, res, next) => {
    try {
      const existing = await jenisSuratModel.findById(req.params.id)
      if (!existing) return res.status(404).json({ message: 'Jenis surat tidak ditemukan' })
      await jenisSuratModel.delete(req.params.id)
      res.json({ message: 'Jenis surat berhasil dihapus' })
    } catch (error) {
      next(error)
    }
  }
}

module.exports = jenisSuratController
