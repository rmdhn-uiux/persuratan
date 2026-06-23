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

const PersetujuanSurat = () => {
  const [pengajuan, setPengajuan] = useState([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(null)
  const [filter, setFilter] = useState('diverifikasi')

  const fetchData = () => {
    setLoading(true)
    pengajuanAPI.getAll({ status: filter }).then(res => {
      setPengajuan(res.data.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }

  useEffect(() => { fetchData() }, [filter])

  const handleApprove = async (id) => {
    setActionLoading(id)
    try {
      await pengajuanAPI.approve(id, { catatan: 'Disetujui' })
      fetchData()
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal menyetujui')
    } finally {
      setActionLoading(null)
    }
  }

  const handleReject = async (id) => {
    const alasan = prompt('Alasan penolakan:')
    if (!alasan) return
    setActionLoading(id)
    try {
      await pengajuanAPI.reject(id, { alasan })
      fetchData()
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal menolak')
    } finally {
      setActionLoading(null)
    }
  }

  return (
    <MainLayout>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Persetujuan Surat</h1>

      <div className="flex gap-2 mb-4">
        {['diverifikasi', 'disetujui', 'ditolak', 'selesai'].map((s) => (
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
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusBadge[p.status]}`}>
                    {statusLabel[p.status]}
                  </span>

                  {p.status === 'diverifikasi' && (
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleApprove(p.id)}
                        disabled={actionLoading === p.id}
                        className="bg-green-500 text-white px-3 py-1.5 rounded-lg text-xs hover:bg-green-600 disabled:opacity-50"
                      >
                        Setujui
                      </button>
                      <button
                        onClick={() => handleReject(p.id)}
                        disabled={actionLoading === p.id}
                        className="bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs hover:bg-red-600 disabled:opacity-50"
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

export default PersetujuanSurat
