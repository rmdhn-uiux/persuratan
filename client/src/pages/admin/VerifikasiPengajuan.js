import React, { useState, useEffect } from 'react'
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

const VerifikasiPengajuan = () => {
  const [pengajuan, setPengajuan] = useState([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(null)
  const [filter, setFilter] = useState('diajukan')

  const fetchData = () => {
    setLoading(true)
    pengajuanAPI.getAll({ status: filter }).then(res => {
      setPengajuan(res.data.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }

  useEffect(() => { fetchData() }, [filter])

  const handleVerify = async (id, status) => {
    const catatan = status === 'rejected' ? prompt('Alasan penolakan:') : ''
    if (status === 'rejected' && !catatan) return

    setActionLoading(id)
    try {
      await pengajuanAPI.verify(id, { status, catatan })
      fetchData()
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal memproses')
    } finally {
      setActionLoading(null)
    }
  }

  return (
    <MainLayout>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Verifikasi Pengajuan</h1>

      <div className="flex gap-2 mb-4">
        {['diajukan', 'diverifikasi', 'ditolak', 'selesai'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filter === s ? 'bg-unusia-green text-white' : 'bg-white text-gray-600 border'
            }`}
          >
            {statusLabel[s]}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="animate-pulse space-y-3">
          {[1, 2, 3].map(i => <div key={i} className="h-20 bg-gray-200 rounded-lg" />)}
        </div>
      ) : pengajuan.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center text-gray-500">
          Tidak ada pengajuan
        </div>
      ) : (
        <div className="space-y-3">
          {pengajuan.map((p) => (
            <div key={p.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium">{p.nama_surat}</p>
                  <p className="text-sm text-gray-500">
                    {p.user_nama} ({p.nim})
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(p.tanggal_pengajuan).toLocaleString('id-ID')}
                  </p>
                  {p.alasan_penolakan && (
                    <p className="text-sm text-red-500 mt-1">Alasan: {p.alasan_penolakan}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusBadge[p.status]}`}>
                    {statusLabel[p.status]}
                  </span>

                  {p.status === 'diajukan' && (
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleVerify(p.id, 'approved')}
                        disabled={actionLoading === p.id}
                        className="bg-green-500 text-white px-3 py-1.5 rounded-lg text-xs hover:bg-green-600"
                      >
                        Setujui
                      </button>
                      <button
                        onClick={() => handleVerify(p.id, 'rejected')}
                        disabled={actionLoading === p.id}
                        className="bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs hover:bg-red-600"
                      >
                        Tolak
                      </button>
                    </div>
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

export default VerifikasiPengajuan
