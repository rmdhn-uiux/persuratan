const errorHandler = (err, req, res, next) => {
  console.error('Error:', err)

  if (err.name === 'MulterError') {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ message: 'Ukuran file maksimal 5MB' })
    }
    return res.status(400).json({ message: err.message })
  }

  if (err.message && err.message.includes('Tipe file')) {
    return res.status(400).json({ message: err.message })
  }

  res.status(err.status || 500).json({
    message: err.message || 'Terjadi kesalahan pada server',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  })
}

const notFound = (req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} tidak ditemukan` })
}

module.exports = { errorHandler, notFound }
