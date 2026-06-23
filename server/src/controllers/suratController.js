const suratModel = require('../models/suratModel')
const pengajuanModel = require('../models/pengajuanModel')

const suratController = {
  getAll: async (req, res, next) => {
    try {
      const data = await suratModel.findAll()
      res.json({ data })
    } catch (error) {
      next(error)
    }
  },

  validasi: async (req, res, next) => {
    try {
      const surat = await suratModel.findByPengajuanId(req.params.pengajuan_id)
      if (!surat) {
        return res.status(404).json({ valid: false, message: 'Surat tidak ditemukan' })
      }

      const pengajuan = await pengajuanModel.findById(req.params.pengajuan_id)
      res.json({
        valid: true,
        data: {
          nomor_surat: pengajuan.nomor_surat,
          status: pengajuan.status,
          tanggal_selesai: pengajuan.tanggal_selesai
        }
      })
    } catch (error) {
      next(error)
    }
  }
}

module.exports = suratController
