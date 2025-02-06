import axios, { AxiosRequestConfig } from 'axios'
import { getAuthHeaders } from '../utils/auth'

export const $api = axios.create({
  baseURL: import.meta.env.VITE_API_URL + '/api',
})

$api.interceptors.request.use((config: AxiosRequestConfig): any => {
  const authHeaders = getAuthHeaders()
  config.headers = {
    ...authHeaders,
  }

  return config
})
