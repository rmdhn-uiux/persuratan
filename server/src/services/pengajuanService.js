const pengajuanModel = require('../models/pengajuanModel')
const persyaratanModel = require('../models/persyaratanModel')
const persetujuanModel = require('../models/persetujuanModel')
const suratModel = require('../models/suratModel')
const jenisSuratModel = require('../models/jenisSuratModel')
const templateSuratModel = require('../models/templateSuratModel')
const userModel = require('../models/userModel')
const pdfService = require('./pdfService')
const qrService = require('./qrService')
const activityLogModel = require('../models/activityLogModel')
const path = require('path')

const pengajuanService = {
  create: async ({ user_id, jenis_surat_id, files }) => {
    const jenisSurat = await jenisSuratModel.findById(jenis_surat_id)
    if (!jenisSurat) throw new Error('Jenis surat tidak ditemukan')

    const pengajuanId = await pengajuanModel.create({ user_id, jenis_surat_id })

    for (const file of files) {
      await persyaratanModel.create({
        pengajuan_id: pengajuanId,
        nama_file: file.originalname,
        path_file: file.path
      })
    }

    await activityLogModel.create({
      user_id,
      aktivitas: `Mengajukan surat ${jenisSurat.nama_surat}`
    })

    return pengajuanId
  },

  getAll: async (filters) => {
    return await pengajuanModel.findAll(filters)
  },

  getById: async (id) => {
    const pengajuan = await pengajuanModel.findById(id)
    if (!pengajuan) throw new Error('Pengajuan tidak ditemukan')

    const persyaratan = await persyaratanModel.findByPengajuanId(id)
    const persetujuan = await persetujuanModel.findByPengajuanId(id)
    const surat = await suratModel.findByPengajuanId(id)

    return { ...pengajuan, persyaratan, persetujuan, surat }
  },

  verify: async ({ pengajuan_id, approver_id, status, catatan }) => {
    const pengajuan = await pengajuanModel.findById(pengajuan_id)
    if (!pengajuan) throw new Error('Pengajuan tidak ditemukan')
    if (pengajuan.status !== 'diajukan') throw new Error('Pengajuan sudah diproses')

    await persetujuanModel.create({
      pengajuan_id, approver_id,
      status: status === 'approved' ? 'diverifikasi' : 'ditolak',
      catatan
    })

    if (status === 'approved') {
      await pengajuanModel.updateStatus(pengajuan_id, 'diverifikasi')
    } else {
      await pengajuanModel.updateStatus(pengajuan_id, 'ditolak', catatan)
    }

    await activityLogModel.create({
      user_id: approver_id,
      aktivitas: `${status === 'approved' ? 'Memverifikasi' : 'Menolak'} pengajuan surat #${pengajuan_id}`
    })
  },

  approve: async ({ pengajuan_id, approver_id, catatan }) => {
    const pengajuan = await pengajuanModel.findById(pengajuan_id)
    if (!pengajuan) throw new Error('Pengajuan tidak ditemukan')
    if (pengajuan.status !== 'diverifikasi') throw new Error('Pengajuan belum diverifikasi')

    await persetujuanModel.create({
      pengajuan_id, approver_id,
      status: 'disetujui',
      catatan
    })

    const nomorSurat = await pengajuanService.generateNomorSurat(pengajuan.jenis_surat_id)
    await pengajuanModel.updateNomorSurat(pengajuan_id, nomorSurat)

    const jenisSurat = await jenisSuratModel.findById(pengajuan.jenis_surat_id)
    const template = await templateSuratModel.findByJenisSuratId(pengajuan.jenis_surat_id)
    const user = await userModel.findById(pengajuan.user_id)

    const qrPath = path.join(__dirname, '../../../generated-qrcode', `qr_${pengajuan_id}.png`)
    await qrService.generate(pengajuan_id, qrPath)

    const pdfPath = path.join(__dirname, '../../../generated-pdf', `surat_${pengajuan_id}.pdf`)
    await pdfService.generate({
      pengajuan,
      user,
      jenisSurat,
      template,
      nomorSurat,
      qrPath,
      outputPath: pdfPath
    })

    await suratModel.create({
      pengajuan_id,
      pdf_path: pdfPath,
      qr_code_path: qrPath
    })

    await pengajuanModel.updateStatus(pengajuan_id, 'selesai')

    await activityLogModel.create({
      user_id: approver_id,
      aktivitas: `Menyetujui surat ${jenisSurat.nama_surat} - ${nomorSurat}`
    })

    return nomorSurat
  },

  reject: async ({ pengajuan_id, approver_id, alasan }) => {
    const pengajuan = await pengajuanModel.findById(pengajuan_id)
    if (!pengajuan) throw new Error('Pengajuan tidak ditemukan')
    if (pengajuan.status !== 'diverifikasi' && pengajuan.status !== 'diajukan') {
      throw new Error('Pengajuan tidak bisa ditolak')
    }

    await persetujuanModel.create({
      pengajuan_id, approver_id,
      status: 'ditolak',
      catatan: alasan
    })

    await pengajuanModel.updateStatus(pengajuan_id, 'ditolak', alasan)

    await activityLogModel.create({
      user_id: approver_id,
      aktivitas: `Menolak pengajuan surat #${pengajuan_id} - ${alasan}`
    })
  },

  generateNomorSurat: async (jenis_surat_id) => {
    const jenisSurat = await jenisSuratModel.findById(jenis_surat_id)
    const date = new Date()
    const tahun = date.getFullYear()
    const bulan = String(date.getMonth() + 1).padStart(2, '0')

    const count = await pengajuanModel.countByStatus()
    const total = count.reduce((acc, curr) => acc + curr.count, 0) + 1

    return `${jenisSurat.kode_surat}/${bulan}/${tahun}/${String(total).padStart(4, '0')}`
  }
}

module.exports = pengajuanService
