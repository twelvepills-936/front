import axios, { AxiosRequestConfig } from 'axios'
import { getAuthHeaders } from '../utils/auth'

export const $api = axios.create({
  baseURL: import.meta.env.VITE_API_URL + '/api',
})

$api.interceptors.request.use((config: any) => {
  const authHeaders = getAuthHeaders()
  
  // Preserve existing headers and add auth headers
  if (!config.headers) {
    config.headers = {}
  }
  
  Object.keys(authHeaders).forEach(key => {
    config.headers[key] = authHeaders[key as keyof typeof authHeaders]
  })

  // Uncomment for debugging:
  // console.log('API Request:', {
  //   method: config.method,
  //   url: config.url,
  //   data: config.data instanceof FormData ? 'FormData' : config.data
  // })

  return config
})

$api.interceptors.response.use(
  (response) => {
    // Success - no logging needed in production
    return response
  },
  (error) => {
    // Log errors for debugging
    if (import.meta.env.DEV) {
      console.error('API Error:', {
        url: error.config?.url,
        status: error.response?.status,
        data: error.response?.data,
      })
    }
    return Promise.reject(error)
  }
)
