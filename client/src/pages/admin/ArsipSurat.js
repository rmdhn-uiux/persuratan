import React, { useState, useEffect } from 'react'
import MainLayout from '../../components/layout/MainLayout'
import { suratAPI } from '../../services/api'

const ArsipSurat = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    suratAPI.getAll().then(res => {
      setData(res.data.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  return (
    <MainLayout>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Arsip Surat</h1>

      {loading ? (
        <div className="animate-pulse space-y-3">
          {[1, 2, 3].map(i => <div key={i} className="h-16 bg-gray-200 rounded-lg" />)}
        </div>
      ) : data.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center text-gray-500">
          Belum ada surat yang diarsipkan
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">No. Surat</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Jenis Surat</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Pemohon</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Tanggal</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {data.map(item => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-mono">{item.nomor_surat}</td>
                  <td className="px-4 py-3 text-sm">{item.nama_surat}</td>
                  <td className="px-4 py-3 text-sm">{item.user_nama}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">
                    {new Date(item.created_at).toLocaleDateString('id-ID')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </MainLayout>
  )
}

export default ArsipSurat
