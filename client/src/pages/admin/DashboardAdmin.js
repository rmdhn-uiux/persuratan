import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import MainLayout from '../../components/layout/MainLayout'
import StatCard from '../../components/ui/StatCard'
import { dashboardAPI } from '../../services/api'
import { useAuth } from '../../context/AuthContext'

const DashboardAdmin = () => {
  const [stats, setStats] = useState(null)
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  useEffect(() => {
    Promise.all([
      dashboardAPI.stats(),
      dashboardAPI.activityLogs(10)
    ]).then(([statsRes, logsRes]) => {
      setStats(statsRes.data.data)
      setLogs(logsRes.data.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const getStatusCount = (status) => {
    return stats?.by_status?.find(s => s.status === status)?.count || 0
  }

  if (loading) {
    return (
      <MainLayout>
        <div className="animate-pulse space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => <div key={i} className="h-24 bg-gray-200 rounded-xl" />)}
          </div>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard Admin</h1>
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
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Pengajuan" value={stats?.total_pengajuan || 0} color="blue" />
        <StatCard title="Diajukan" value={getStatusCount('diajukan')} color="yellow" />
        <StatCard title="Diverifikasi" value={getStatusCount('diverifikasi')} color="purple" />
        <StatCard title="Selesai" value={getStatusCount('selesai')} color="green" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="font-semibold mb-4">Aktivitas Terbaru</h2>
        <div className="space-y-3">
          {logs.length === 0 ? (
            <p className="text-gray-500 text-sm">Belum ada aktivitas</p>
          ) : (
            logs.map((log) => (
              <div key={log.id} className="flex items-start gap-3 text-sm">
                <div className="w-2 h-2 mt-2 rounded-full bg-unusia-green flex-shrink-0" />
                <div>
                  <p className="text-gray-700">{log.aktivitas}</p>
                  <p className="text-xs text-gray-400">
                    {log.user_nama} • {new Date(log.created_at).toLocaleString('id-ID')}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </MainLayout>
  )
}

export default DashboardAdmin
