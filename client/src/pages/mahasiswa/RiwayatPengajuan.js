import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import MainLayout from '../../components/layout/MainLayout'
import { pengajuanAPI } from '../../services/api'

const statusBadge = {
  diajukan: 'bg-yellow-100 text-yellow-800',
  diverifikasi: 'bg-blue-100 text-blue-800',
  disetujui: 'bg-purple-100 text-purple-800',
  ditolak: 'bg-red-100 text-red-800',
  selesai: 'bg-green-100 text-green-800',
}

const statusLabel = {
  diajukan: 'Diajukan',
  diverifikasi: 'Diverifikasi',
  disetujui: 'Disetujui',
  ditolak: 'Ditolak',
  selesai: 'Selesai',
}

const RiwayatPengajuan = () => {
  const [pengajuan, setPengajuan] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    pengajuanAPI.getAll().then(res => {
      setPengajuan(res.data.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const handleDownload = async (id) => {
    try {
      const res = await pengajuanAPI.downloadPdf(id)
      const url = window.URL.createObjectURL(new Blob([res.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `surat_${id}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (err) {
      alert('Gagal mengunduh surat')
    }
  }

  return (
    <MainLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Riwayat Pengajuan</h1>
        <Link
          to="/pengajuan/baru"
          className="bg-unusia-green text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700"
        >
          + Ajukan Baru
        </Link>
      </div>

      {loading ? (
        <div className="animate-pulse space-y-3">
          {[1, 2, 3].map(i => <div key={i} className="h-16 bg-gray-200 rounded-lg" />)}
        </div>
      ) : pengajuan.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center text-gray-500">
          <p className="text-lg">Belum ada pengajuan surat</p>
          <Link to="/pengajuan/baru" className="text-unusia-green font-medium mt-2 inline-block">
            Ajukan surat sekarang
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {pengajuan.map((p) => (
            <div key={p.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{p.nama_surat}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(p.tanggal_pengajuan).toLocaleDateString('id-ID')}
                    {p.nomor_surat && ` • ${p.nomor_surat}`}
                  </p>
                  {p.alasan_penolakan && (
                    <p className="text-sm text-red-500 mt-1">Alasan: {p.alasan_penolakan}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusBadge[p.status]}`}>
                    {statusLabel[p.status]}
                  </span>
                  {p.status === 'selesai' && (
                    <button
                      onClick={() => handleDownload(p.id)}
                      className="bg-unusia-green text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-green-700"
                    >
                      Download PDF
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </MainLayout>
  )
}

export default RiwayatPengajuan
