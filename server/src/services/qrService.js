const QRCode = require('qrcode')

const qrService = {
  generate: async (pengajuanId, outputPath) => {
    const baseUrl = process.env.BASE_URL || 'http://localhost:5000'
    const data = `${baseUrl}/api/surat/validasi/${pengajuanId}`

    await QRCode.toFile(outputPath, data, {
      color: {
        dark: '#000000',
        light: '#ffffff'
      },
      width: 300,
      margin: 2
    })

    return outputPath
  }
}

module.exports = qrService
