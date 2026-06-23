import axios from 'axios'

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  me: () => api.get('/auth/me'),
}

export const pengajuanAPI = {
  getAll: (params) => api.get('/pengajuan', { params }),
  getById: (id) => api.get(`/pengajuan/${id}`),
  create: (data) => api.post('/pengajuan', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  verify: (id, data) => api.put(`/pengajuan/${id}/verify`, data),
  approve: (id, data) => api.put(`/pengajuan/${id}/approve`, data),
  reject: (id, data) => api.put(`/pengajuan/${id}/reject`, data),
  downloadPdf: (id) => api.get(`/pengajuan/${id}/download`, { responseType: 'blob' }),
}

export const jenisSuratAPI = {
  getAll: () => api.get('/jenis-surat'),
  getById: (id) => api.get(`/jenis-surat/${id}`),
  create: (data) => api.post('/jenis-surat', data),
  update: (id, data) => api.put(`/jenis-surat/${id}`, data),
  delete: (id) => api.delete(`/jenis-surat/${id}`),
}

export const templateSuratAPI = {
  getAll: () => api.get('/template-surat'),
  getByJenisSurat: (jenis_surat_id) => api.get(`/template-surat/${jenis_surat_id}`),
  upsert: (data) => api.post('/template-surat', data),
  delete: (jenis_surat_id) => api.delete(`/template-surat/${jenis_surat_id}`),
}

export const userAPI = {
  getAll: (params) => api.get('/users', { params }),
  getById: (id) => api.get(`/users/${id}`),
  create: (data) => api.post('/users', data),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
}

export const dashboardAPI = {
  stats: () => api.get('/dashboard/stats'),
  activityLogs: (limit) => api.get('/dashboard/activity-logs', { params: { limit } }),
}

export const suratAPI = {
  getAll: () => api.get('/surat'),
  validasi: (pengajuan_id) => api.get(`/surat/validasi/${pengajuan_id}`),
}

export default api
