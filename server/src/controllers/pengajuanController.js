const pengajuanService = require('../services/pengajuanService')

const pengajuanController = {
  create: async (req, res, next) => {
    try {
      const { jenis_surat_id } = req.body
      if (!jenis_surat_id) {
        return res.status(400).json({ message: 'Jenis surat harus dipilih' })
      }
      const files = req.files || []
      const pengajuanId = await pengajuanService.create({
        user_id: req.user.id,
        jenis_surat_id,
        files
      })
      res.status(201).json({ message: 'Pengajuan berhasil', data: { id: pengajuanId } })
    } catch (error) {
      next(error)
    }
  },

  getAll: async (req, res, next) => {
    try {
      const filters = {}

      if (req.user.role === 'mahasiswa') {
        filters.user_id = req.user.id
      }
      if (req.query.status) {
        filters.status = req.query.status
      }

      const data = await pengajuanService.getAll(filters)
      res.json({ data })
    } catch (error) {
      next(error)
    }
  },

  getById: async (req, res, next) => {
    try {
      const data = await pengajuanService.getById(req.params.id)
      if (req.user.role === 'mahasiswa' && data.user_id !== req.user.id) {
        return res.status(403).json({ message: 'Akses ditolak' })
      }
      res.json({ data })
    } catch (error) {
      if (error.message.includes('tidak ditemukan')) {
        return res.status(404).json({ message: error.message })
      }
      next(error)
    }
  },

  verify: async (req, res, next) => {
    try {
      const { status, catatan } = req.body
      if (!status || !['approved', 'rejected'].includes(status)) {
        return res.status(400).json({ message: 'Status harus approved atau rejected' })
      }
      await pengajuanService.verify({
        pengajuan_id: req.params.id,
        approver_id: req.user.id,
        status,
        catatan
      })
      res.json({ message: `Pengajuan ${status === 'approved' ? 'diverifikasi' : 'ditolak'}` })
    } catch (error) {
      if (error.message.includes('tidak ditemukan') || error.message.includes('sudah diproses')) {
        return res.status(400).json({ message: error.message })
      }
      next(error)
    }
  },

  approve: async (req, res, next) => {
    try {
      const { catatan } = req.body
      const nomorSurat = await pengajuanService.approve({
        pengajuan_id: req.params.id,
        approver_id: req.user.id,
        catatan
      })
      res.json({ message: 'Surat disetujui', data: { nomor_surat: nomorSurat } })
    } catch (error) {
      if (error.message.includes('tidak ditemukan') || error.message.includes('belum diverifikasi')) {
        return res.status(400).json({ message: error.message })
      }
      next(error)
    }
  },

  reject: async (req, res, next) => {
    try {
      const { alasan } = req.body
      if (!alasan) {
        return res.status(400).json({ message: 'Alasan penolakan harus diisi' })
      }
      await pengajuanService.reject({
        pengajuan_id: req.params.id,
        approver_id: req.user.id,
        alasan
      })
      res.json({ message: 'Surat ditolak' })
    } catch (error) {
      if (error.message.includes('tidak ditemukan') || error.message.includes('tidak bisa ditolak')) {
        return res.status(400).json({ message: error.message })
      }
      next(error)
    }
  },

  downloadPdf: async (req, res, next) => {
    try {
      const data = await pengajuanService.getById(req.params.id)
      if (!data.surat) {
        return res.status(404).json({ message: 'Surat belum tersedia' })
      }
      if (req.user.role === 'mahasiswa' && data.user_id !== req.user.id) {
        return res.status(403).json({ message: 'Akses ditolak' })
      }
      res.download(data.surat.pdf_path, `surat_${data.nomor_surat}.pdf`)
    } catch (error) {
      next(error)
    }
  }
}

module.exports = pengajuanController
