import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const mahasiswaMenu = [
  { to: '/dashboard-mahasiswa', label: 'Dashboard', icon: '📊' },
  { to: '/pengajuan/baru', label: 'Ajukan Surat', icon: '✉️' },
  { to: '/pengajuan/saya', label: 'Pengajuan Saya', icon: '📋' },
]

const adminMenu = [
  { to: '/dashboard-admin', label: 'Dashboard', icon: '📊' },
  { to: '/admin/pengajuan', label: 'Verifikasi Pengajuan', icon: '🔍' },
  { to: '/admin/jenis-surat', label: 'Jenis Surat', icon: '📑' },
  { to: '/admin/template', label: 'Template Surat', icon: '📄' },
  { to: '/admin/arsip', label: 'Arsip Surat', icon: '📁' },
  { to: '/admin/mahasiswa', label: 'Data Mahasiswa', icon: '👥' },
]

const kaprodiMenu = [
  { to: '/dashboard-kaprodi', label: 'Dashboard', icon: '📊' },
  { to: '/kaprodi/pengajuan', label: 'Persetujuan Surat', icon: '✅' },
]

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth()

  const getMenu = () => {
    if (user?.role === 'mahasiswa') return mahasiswaMenu
    if (user?.role === 'admin') return adminMenu
    if (user?.role === 'kaprodi') return kaprodiMenu
    return []
  }

  const menu = getMenu()

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={onClose} />
      )}
      <aside className={`fixed top-0 left-0 z-50 h-full w-64 bg-white shadow-lg transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:z-auto ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-4 border-b">
          <h2 className="font-bold text-unusia-green text-lg">FTIK UNUSIA</h2>
          <p className="text-sm text-gray-500">Sistem Persuratan</p>
          <div className="mt-3 p-2 bg-gray-50 rounded">
            <p className="text-sm font-medium">{user?.nama}</p>
            <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
          </div>
        </div>
        <nav className="p-2">
          {menu.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-unusia-green text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              <span>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
          <button
            onClick={logout}
            className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg"
          >
            Logout
          </button>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
