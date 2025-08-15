import axios from 'axios'
import { queryClient } from '../app/queryClient'

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://jsonplaceholder.typicode.com',
  timeout: 20_000,
})

http.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

http.interceptors.response.use(
  (r) => r,
  (error) => {
    if (error.response?.status === 401) {
      queryClient.removeQueries({ queryKey: ['me'] })
    }
    return Promise.reject(error)
  }
)
