import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import ProtectedRoute from './routes/ProtectedRoute'

import LoginPage from './pages/auth/LoginPage'
import DashboardMahasiswa from './pages/mahasiswa/DashboardMahasiswa'
import BuatPengajuan from './pages/mahasiswa/BuatPengajuan'
import RiwayatPengajuan from './pages/mahasiswa/RiwayatPengajuan'
import DashboardAdmin from './pages/admin/DashboardAdmin'
import VerifikasiPengajuan from './pages/admin/VerifikasiPengajuan'
import KelolaJenisSurat from './pages/admin/KelolaJenisSurat'
import KelolaTemplate from './pages/admin/KelolaTemplate'
import ArsipSurat from './pages/admin/ArsipSurat'
import DataMahasiswa from './pages/admin/DataMahasiswa'
import DashboardKaprodi from './pages/kaprodi/DashboardKaprodi'
import PersetujuanSurat from './pages/kaprodi/PersetujuanSurat'

const App = () => {
  const { user } = useAuth()

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to={`/dashboard-${user.role}`} /> : <LoginPage />} />

      <Route path="/dashboard-mahasiswa" element={<ProtectedRoute roles={['mahasiswa']}><DashboardMahasiswa /></ProtectedRoute>} />
      <Route path="/pengajuan/baru" element={<ProtectedRoute roles={['mahasiswa']}><BuatPengajuan /></ProtectedRoute>} />
      <Route path="/pengajuan/saya" element={<ProtectedRoute roles={['mahasiswa']}><RiwayatPengajuan /></ProtectedRoute>} />

      <Route path="/dashboard-admin" element={<ProtectedRoute roles={['admin']}><DashboardAdmin /></ProtectedRoute>} />
      <Route path="/admin/pengajuan" element={<ProtectedRoute roles={['admin']}><VerifikasiPengajuan /></ProtectedRoute>} />
      <Route path="/admin/jenis-surat" element={<ProtectedRoute roles={['admin']}><KelolaJenisSurat /></ProtectedRoute>} />
      <Route path="/admin/template" element={<ProtectedRoute roles={['admin']}><KelolaTemplate /></ProtectedRoute>} />
      <Route path="/admin/arsip" element={<ProtectedRoute roles={['admin']}><ArsipSurat /></ProtectedRoute>} />
      <Route path="/admin/mahasiswa" element={<ProtectedRoute roles={['admin']}><DataMahasiswa /></ProtectedRoute>} />

      <Route path="/dashboard-kaprodi" element={<ProtectedRoute roles={['kaprodi']}><DashboardKaprodi /></ProtectedRoute>} />
      <Route path="/kaprodi/pengajuan" element={<ProtectedRoute roles={['kaprodi']}><PersetujuanSurat /></ProtectedRoute>} />

      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  )
}

export default App
