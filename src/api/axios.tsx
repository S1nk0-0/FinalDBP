import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://cs2031-2026-1-pc2-studytrack-production.up.railway.app/',
  
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('jwt')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
});

export default api



