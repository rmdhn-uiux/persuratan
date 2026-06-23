import React, { useState, useEffect } from 'react'
import MainLayout from '../../components/layout/MainLayout'
import { templateSuratAPI, jenisSuratAPI } from '../../services/api'

const KelolaTemplate = () => {
  const [jenisSurat, setJenisSurat] = useState([])
  const [selectedJenis, setSelectedJenis] = useState('')
  const [template, setTemplate] = useState('')
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    jenisSuratAPI.getAll().then(res => setJenisSurat(res.data.data)).catch(() => {})
  }, [])

  const loadTemplate = async (jenisId) => {
    if (!jenisId) {
      setTemplate('')
      return
    }
    setLoading(true)
    try {
      const res = await templateSuratAPI.getByJenisSurat(jenisId)
      setTemplate(res.data.data.isi_template || '')
    } catch {
      setTemplate('')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (selectedJenis) loadTemplate(selectedJenis)
  }, [selectedJenis])

  const handleSave = async () => {
    if (!selectedJenis || !template) return
    setSaving(true)
    setMessage('')
    try {
      await templateSuratAPI.upsert({ jenis_surat_id: parseInt(selectedJenis), isi_template: template })
      setMessage('Template berhasil disimpan')
    } catch {
      setMessage('Gagal menyimpan template')
    } finally {
      setSaving(false)
    }
  }

  return (
    <MainLayout>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Template Surat</h1>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-3xl">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Jenis Surat</label>
          <select
            value={selectedJenis}
            onChange={e => setSelectedJenis(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-unusia-green"
          >
            <option value="">-- Pilih --</option>
            {jenisSurat.map(js => (
              <option key={js.id} value={js.id}>{js.nama_surat}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="animate-pulse h-64 bg-gray-200 rounded-lg" />
        ) : selectedJenis ? (
          <>
            <div className="mb-2 text-sm text-gray-500">
              Gunakan variabel: {'{nama}'}, {'{nim}'}, {'{nomor_surat}'}, {'{tanggal}'}
            </div>
            <textarea
              value={template}
              onChange={e => setTemplate(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-unusia-green font-mono text-sm"
              rows="15"
              placeholder="Isi template surat..."
            />
            <div className="flex items-center gap-3 mt-4">
              <button
                onClick={handleSave}
                disabled={saving}
                className="bg-unusia-green text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-green-700 disabled:opacity-50"
              >
                {saving ? 'Menyimpan...' : 'Simpan Template'}
              </button>
              {message && (
                <span className={`text-sm ${message.includes('berhasil') ? 'text-green-600' : 'text-red-600'}`}>
                  {message}
                </span>
              )}
            </div>
          </>
        ) : (
          <div className="text-center text-gray-400 py-12">Pilih jenis surat untuk mengelola template</div>
        )}
      </div>
    </MainLayout>
  )
}

export default KelolaTemplate
