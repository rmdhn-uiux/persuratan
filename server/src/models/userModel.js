const pool = require('../config/database')

const userModel = {
  findByNim: async (nim) => {
    const [rows] = await pool.query('SELECT * FROM users WHERE nim = ?', [nim])
    return rows[0]
  },

  findByEmail: async (email) => {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email])
    return rows[0]
  },

  findById: async (id) => {
    const [rows] = await pool.query('SELECT id, nim, nama, email, role, created_at FROM users WHERE id = ?', [id])
    return rows[0]
  },

  findAll: async (role = null) => {
    let query = 'SELECT id, nim, nama, email, role, created_at FROM users'
    const params = []
    if (role) {
      query += ' WHERE role = ?'
      params.push(role)
    }
    query += ' ORDER BY created_at DESC'
    const [rows] = await pool.query(query, params)
    return rows
  },

  create: async ({ nim, nama, email, password, role }) => {
    const [result] = await pool.query(
      'INSERT INTO users (nim, nama, email, password, role) VALUES (?, ?, ?, ?, ?)',
      [nim, nama, email, password, role]
    )
    return result.insertId
  },

  update: async (id, data) => {
    const keys = Object.keys(data)
    const values = Object.values(data)
    const setClause = keys.map(key => `${key} = ?`).join(', ')
    await pool.query(`UPDATE users SET ${setClause} WHERE id = ?`, [...values, id])
  },

  delete: async (id) => {
    await pool.query('DELETE FROM users WHERE id = ?', [id])
  },

  countByRole: async () => {
    const [rows] = await pool.query(
      'SELECT role, COUNT(*) as count FROM users GROUP BY role'
    )
    return rows
  }
}

module.exports = userModel
