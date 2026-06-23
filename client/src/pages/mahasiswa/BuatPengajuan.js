import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import MainLayout from '../../components/layout/MainLayout'
import { jenisSuratAPI, pengajuanAPI } from '../../services/api'

const BuatPengajuan = () => {
  const navigate = useNavigate()
  const [jenisSurat, setJenisSurat] = useState([])
  const [selectedJenis, setSelectedJenis] = useState('')
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    jenisSuratAPI.getAll().then(res => setJenisSurat(res.data.data)).catch(() => {})
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!selectedJenis) {
      setError('Pilih jenis surat')
      return
    }
    setError('')
    setLoading(true)

    try {
      const formData = new FormData()
      formData.append('jenis_surat_id', selectedJenis)
      files.forEach(file => formData.append('files', file))

      await pengajuanAPI.create(formData)
      navigate('/pengajuan/saya')
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal mengajukan surat')
    } finally {
      setLoading(false)
    }
  }

  return (
    <MainLayout>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Ajukan Surat Baru</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-2xl">
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm mb-4">{error}</div>
        )}

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Jenis Surat</label>
          <select
            value={selectedJenis}
            onChange={(e) => setSelectedJenis(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-unusia-green"
            required
          >
            <option value="">-- Pilih Jenis Surat --</option>
            {jenisSurat.map(js => (
              <option key={js.id} value={js.id}>{js.nama_surat}</option>
            ))}
          </select>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload Berkas Persyaratan (PDF/JPG/PNG)
          </label>
          <input
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => setFiles([...e.target.files])}
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-unusia-green file:text-white hover:file:bg-green-700"
          />
          {files.length > 0 && (
            <div className="mt-2 text-sm text-gray-500">{files.length} file dipilih</div>
          )}
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="bg-unusia-green text-white px-6 py-2.5 rounded-lg font-medium hover:bg-green-700 transition-colors disabled:opacity-50"
          >
            {loading ? 'Mengirim...' : 'Ajukan Surat'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/pengajuan/saya')}
            className="px-6 py-2.5 rounded-lg font-medium border border-gray-300 hover:bg-gray-50 transition-colors"
          >
            Batal
          </button>
        </div>
      </form>
    </MainLayout>
  )
}

export default BuatPengajuan
