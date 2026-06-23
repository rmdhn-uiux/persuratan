const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const userModel = require('../models/userModel')

const authService = {
  register: async ({ nim, nama, email, password, role = 'mahasiswa' }) => {
    const existingNim = await userModel.findByNim(nim)
    if (existingNim) throw new Error('NIM sudah terdaftar')

    const existingEmail = await userModel.findByEmail(email)
    if (existingEmail) throw new Error('Email sudah terdaftar')

    const hashedPassword = await bcrypt.hash(password, 10)
    const userId = await userModel.create({
      nim, nama, email, password: hashedPassword, role
    })

    return { id: userId, nim, nama, email, role }
  },

  login: async ({ nim, password }) => {
    const user = await userModel.findByNim(nim)
    if (!user) throw new Error('NIM atau password salah')

    const isValid = await bcrypt.compare(password, user.password)
    if (!isValid) throw new Error('NIM atau password salah')

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    )

    return {
      token,
      user: {
        id: user.id,
        nim: user.nim,
        nama: user.nama,
        email: user.email,
        role: user.role
      }
    }
  },

  getCurrentUser: async (userId) => {
    const user = await userModel.findById(userId)
    if (!user) throw new Error('User tidak ditemukan')
    return user
  }
}

module.exports = authService
