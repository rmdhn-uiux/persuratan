import React, { useState, useEffect } from 'react'
import MainLayout from '../../components/layout/MainLayout'
import { userAPI } from '../../services/api'

const DataMahasiswa = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [form, setForm] = useState({ nim: '', nama: '', email: '', password: '', role: 'mahasiswa' })

  const fetchData = () => {
    setLoading(true)
    userAPI.getAll({ role: 'mahasiswa' }).then(res => {
      setData(res.data.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }

  useEffect(() => { fetchData() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = { ...form }
      if (editItem && !payload.password) delete payload.password
      if (editItem) {
        await userAPI.update(editItem.id, payload)
      } else {
        await userAPI.create(payload)
      }
      setShowModal(false)
      setEditItem(null)
      setForm({ nim: '', nama: '', email: '', password: '', role: 'mahasiswa' })
      fetchData()
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal menyimpan')
    }
  }

  const handleEdit = (item) => {
    setEditItem(item)
    setForm({ nim: item.nim, nama: item.nama, email: item.email, password: '', role: item.role })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus mahasiswa ini?')) return
    try {
      await userAPI.delete(id)
      fetchData()
    } catch (err) {
      alert('Gagal menghapus')
    }
  }

  return (
    <MainLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Data Mahasiswa</h1>
        <button
          onClick={() => { setEditItem(null); setForm({ nim: '', nama: '', email: '', password: '', role: 'mahasiswa' }); setShowModal(true) }}
          className="bg-unusia-green text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700"
        >
          + Tambah
        </button>
      </div>

      {loading ? (
        <div className="animate-pulse space-y-3">
          {[1, 2, 3].map(i => <div key={i} className="h-16 bg-gray-200 rounded-lg" />)}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">NIM</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Nama</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Email</th>
                <th className="text-right px-4 py-3 text-sm font-medium text-gray-500">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {data.map(item => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-mono">{item.nim}</td>
                  <td className="px-4 py-3 text-sm">{item.nama}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{item.email}</td>
                  <td className="px-4 py-3 text-sm text-right">
                    <button onClick={() => handleEdit(item)} className="text-blue-600 hover:underline mr-3">Edit</button>
                    <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:underline">Hapus</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h2 className="text-lg font-bold mb-4">{editItem ? 'Edit' : 'Tambah'} Mahasiswa</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">NIM</label>
                <input value={form.nim} onChange={e => setForm({ ...form, nim: e.target.value })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-unusia-green" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama</label>
                <input value={form.nama} onChange={e => setForm({ ...form, nama: e.target.value })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-unusia-green" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-unusia-green" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password {editItem && '(kosongkan jika tidak diubah)'}</label>
                <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-unusia-green" />
              </div>
              <div className="flex gap-2 pt-2">
                <button type="submit" className="bg-unusia-green text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700">Simpan</button>
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-lg text-sm border hover:bg-gray-50">Batal</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </MainLayout>
  )
}

export default DataMahasiswa
