import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import MainLayout from '../../components/layout/MainLayout'
import StatCard from '../../components/ui/StatCard'
import { dashboardAPI } from '../../services/api'
import { useAuth } from '../../context/AuthContext'

const DashboardMahasiswa = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  useEffect(() => {
    dashboardAPI.stats().then(res => {
      setStats(res.data.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  return (
    <MainLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard Mahasiswa</h1>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Logout
        </button>
      </div>

      {loading ? (
        <div className="animate-pulse space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-gray-200 rounded-xl" />
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <StatCard title="Total Pengajuan" value={stats?.pengajuan_saya || 0} color="blue" />
          <StatCard title="Sedang Diproses" value={stats?.pengajuan_diproses || 0} color="yellow" />
          <StatCard title="Selesai" value={stats?.by_status?.find(s => s.status === 'selesai')?.count || 0} color="green" />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link to="/pengajuan/baru" className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
          <h3 className="font-semibold text-lg">Ajukan Surat Baru</h3>
          <p className="text-gray-500 text-sm mt-1">Buat pengajuan surat secara online</p>
        </Link>
        <Link to="/pengajuan/saya" className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
          <h3 className="font-semibold text-lg">Riwayat Pengajuan</h3>
          <p className="text-gray-500 text-sm mt-1">Lihat status dan riwayat pengajuan surat</p>
        </Link>
      </div>
    </MainLayout>
  )
}

export default DashboardMahasiswa
