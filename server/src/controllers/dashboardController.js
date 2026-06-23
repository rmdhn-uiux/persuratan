const pengajuanModel = require('../models/pengajuanModel')
const userModel = require('../models/userModel')
const activityLogModel = require('../models/activityLogModel')

const dashboardController = {
  stats: async (req, res, next) => {
    try {
      const statusCount = await pengajuanModel.countByStatus()
      const userCount = await userModel.countByRole()
      const monthlyData = await pengajuanModel.countByMonth()

      const stats = {
        total_pengajuan: statusCount.reduce((a, b) => a + b.count, 0),
        total_mahasiswa: (userCount.find(u => u.role === 'mahasiswa') || {}).count || 0,
        by_status: statusCount,
        by_role: userCount,
        monthly: monthlyData
      }

      if (req.user.role === 'mahasiswa') {
        const userPengajuan = await pengajuanModel.findAll({ user_id: req.user.id })
        stats.pengajuan_saya = userPengajuan.length
        stats.pengajuan_diproses = userPengajuan.filter(p =>
          ['diverifikasi', 'disetujui'].includes(p.status)
        ).length
      }

      res.json({ data: stats })
    } catch (error) {
      next(error)
    }
  },

  activityLogs: async (req, res, next) => {
    try {
      const data = await activityLogModel.findAll(req.query.limit || 50)
      res.json({ data })
    } catch (error) {
      next(error)
    }
  }
}

module.exports = dashboardController
