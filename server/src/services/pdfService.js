const PDFDocument = require('pdfkit')
const fs = require('fs')

const pdfService = {
  generate: async ({ pengajuan, user, jenisSurat, template, nomorSurat, qrPath, outputPath }) => {
    return new Promise((resolve, reject) => {
      const margin = 57
      const pageWidth = 595.28

      const doc = new PDFDocument({
        size: 'A4',
        margins: { top: 60, bottom: 60, left: margin, right: margin }
      })

      const stream = fs.createWriteStream(outputPath)
      doc.pipe(stream)

      doc.font('Helvetica-Bold').fontSize(14)
      doc.text('FAKULTAS TEKNIK DAN ILMU KOMPUTER', { align: 'center' })
      doc.font('Helvetica').fontSize(12)
      doc.text('UNIVERSITAS NAHDLATUL ULAMA INDONESIA', { align: 'center' })
      doc.fontSize(9)
      doc.text('Jl. Taman Amir Hamzah No.5, Pegangsaan, Menteng, Jakarta Pusat 10320', { align: 'center' })
      doc.text('Telp: (021) 31930308 | Email: ftik@unusia.ac.id', { align: 'center' })

      const lineY = doc.y + 5
      const lineRight = pageWidth - margin
      doc.moveTo(margin, lineY).lineTo(lineRight, lineY).lineWidth(2).stroke()
      doc.moveTo(margin, lineY + 3).lineTo(lineRight, lineY + 3).lineWidth(0.5).stroke()

      doc.moveDown(2)

      doc.font('Helvetica-Bold').fontSize(11)
      doc.text(`Nomor: ${nomorSurat}`, { align: 'center' })
      doc.moveDown(1.5)

      doc.fontSize(12)
      doc.text('SURAT KETERANGAN', { align: 'center' })
      doc.moveDown(0.5)
      doc.font('Helvetica').fontSize(10)
      doc.text(jenisSurat.nama_surat, { align: 'center' })
      doc.moveDown(2)

      let content = template ? template.isi_template : ''
      content = content
        .replace(/{nama}/g, user.nama)
        .replace(/{nim}/g, user.nim)
        .replace(/{nomor_surat}/g, nomorSurat)
        .replace(/{tanggal}/g, new Date().toLocaleDateString('id-ID', {
          year: 'numeric', month: 'long', day: 'numeric'
        }))

      doc.font('Helvetica').fontSize(11)
      doc.text(content, {
        align: 'justify',
        lineGap: 6
      })

      doc.moveDown(3)

      const ttdX = 350
      doc.text('Jakarta, ' + new Date().toLocaleDateString('id-ID', {
        year: 'numeric', month: 'long', day: 'numeric'
      }), ttdX, doc.y, { align: 'left' })
      doc.moveDown(0.5)
      doc.text('Dekan FTIK UNUSIA', ttdX, doc.y, { align: 'left' })
      doc.moveDown(4)
      doc.text('( ____________________ )', ttdX, doc.y, { align: 'left' })

      doc.moveDown(2)

      if (fs.existsSync(qrPath)) {
        doc.image(qrPath, margin, doc.y, { width: 80, height: 80 })
        doc.fontSize(8)
        doc.text('Scan untuk validasi surat', margin, doc.y + 5)
      }

      doc.fontSize(8)
      doc.text(
        'Dokumen ini telah ditandatangani secara elektronik.',
        margin, doc.page.height - 40,
        { align: 'center' }
      )

      doc.end()
      stream.on('finish', resolve)
      stream.on('error', reject)
    })
  }
}

module.exports = pdfService
