const authService = require('../services/authService')

const authController = {
  register: async (req, res, next) => {
    try {
      const user = await authService.register(req.body)
      res.status(201).json({ message: 'Registrasi berhasil', data: user })
    } catch (error) {
      if (error.message.includes('sudah terdaftar')) {
        return res.status(400).json({ message: error.message })
      }
      next(error)
    }
  },

  login: async (req, res, next) => {
    try {
      const { nim, password } = req.body
      if (!nim || !password) {
        return res.status(400).json({ message: 'NIM dan password harus diisi' })
      }
      const result = await authService.login({ nim, password })
      res.json({ message: 'Login berhasil', ...result })
    } catch (error) {
      if (error.message.includes('salah')) {
        return res.status(401).json({ message: error.message })
      }
      next(error)
    }
  },

  me: async (req, res, next) => {
    try {
      const user = await authService.getCurrentUser(req.user.id)
      res.json({ data: user })
    } catch (error) {
      next(error)
    }
  }
}

module.exports = authController
