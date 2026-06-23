const pool = require('../config/database')

const activityLogModel = {
  findAll: async (limit = 50) => {
    const [rows] = await pool.query(`
      SELECT al.*, u.nama as user_nama, u.role
      FROM activity_logs al
      LEFT JOIN users u ON al.user_id = u.id
      ORDER BY al.created_at DESC
      LIMIT ?
    `, [limit])
    return rows
  },

  create: async ({ user_id, aktivitas }) => {
    const [result] = await pool.query(
      'INSERT INTO activity_logs (user_id, aktivitas) VALUES (?, ?)',
      [user_id, aktivitas]
    )
    return result.insertId
  }
}

module.exports = activityLogModel
