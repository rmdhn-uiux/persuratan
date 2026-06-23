const bcrypt = require('bcryptjs')
const userModel = require('../models/userModel')

const userController = {
  getAll: async (req, res, next) => {
    try {
      const { role } = req.query
      const data = await userModel.findAll(role)
      res.json({ data })
    } catch (error) {
      next(error)
    }
  },

  getById: async (req, res, next) => {
    try {
      const data = await userModel.findById(req.params.id)
      if (!data) return res.status(404).json({ message: 'User tidak ditemukan' })
      res.json({ data })
    } catch (error) {
      next(error)
    }
  },

  create: async (req, res, next) => {
    try {
      const { nim, nama, email, password, role } = req.body
      if (!nim || !nama || !email || !password) {
        return res.status(400).json({ message: 'Semua field harus diisi' })
      }
      const hashedPassword = await bcrypt.hash(password, 10)
      const id = await userModel.create({ nim, nama, email, password: hashedPassword, role: role || 'mahasiswa' })
      res.status(201).json({ message: 'User berhasil ditambahkan', data: { id } })
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ message: 'NIM atau email sudah digunakan' })
      }
      next(error)
    }
  },

  update: async (req, res, next) => {
    try {
      const existing = await userModel.findById(req.params.id)
      if (!existing) return res.status(404).json({ message: 'User tidak ditemukan' })
      const data = { ...req.body }
      if (data.password) {
        data.password = await bcrypt.hash(data.password, 10)
      }
      await userModel.update(req.params.id, data)
      res.json({ message: 'User berhasil diperbarui' })
    } catch (error) {
      next(error)
    }
  },

  delete: async (req, res, next) => {
    try {
      const existing = await userModel.findById(req.params.id)
      if (!existing) return res.status(404).json({ message: 'User tidak ditemukan' })
      await userModel.delete(req.params.id)
      res.json({ message: 'User berhasil dihapus' })
    } catch (error) {
      next(error)
    }
  }
}

module.exports = userController
