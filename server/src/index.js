const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const path = require('path')

dotenv.config()

const authRoutes = require('./routes/authRoutes')
const pengajuanRoutes = require('./routes/pengajuanRoutes')
const jenisSuratRoutes = require('./routes/jenisSuratRoutes')
const templateSuratRoutes = require('./routes/templateSuratRoutes')
const userRoutes = require('./routes/userRoutes')
const dashboardRoutes = require('./routes/dashboardRoutes')
const suratRoutes = require('./routes/suratRoutes')
const { errorHandler, notFound } = require('./middlewares/errorHandler')

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/uploads', express.static(path.join(__dirname, '../../uploads')))
app.use('/generated-pdf', express.static(path.join(__dirname, '../../generated-pdf')))
app.use('/generated-qrcode', express.static(path.join(__dirname, '../../generated-qrcode')))

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', service: 'Sistem Persuratan FTIK UNUSIA' })
})

app.use('/api/auth', authRoutes)
app.use('/api/pengajuan', pengajuanRoutes)
app.use('/api/jenis-surat', jenisSuratRoutes)
app.use('/api/template-surat', templateSuratRoutes)
app.use('/api/users', userRoutes)
app.use('/api/dashboard', dashboardRoutes)
app.use('/api/surat', suratRoutes)

app.use(notFound)
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
