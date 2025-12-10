import axios from 'axios'
import { getAuthHeaders } from '../utils/auth'

const apiUrl = import.meta.env.VITE_API_URL
if (!apiUrl) {
  console.error('VITE_API_URL is not defined! Please set it in your .env file or environment variables.')
}

export const $api = axios.create({
  baseURL: apiUrl ? `${apiUrl}/api` : '/api',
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
    // Suppress network errors in dev mode to reduce console spam
    // These are common when API server is not running or unreachable
    if (import.meta.env.DEV) {
      const isNetworkError = 
        error.code === 'ERR_NETWORK' || 
        error.message?.includes('fetch') ||
        error.message?.includes('Network Error') ||
        !error.response // No response means network error
      
      if (isNetworkError) {
        // Log network errors for important endpoints
        const url = error.config?.url || ''
        const isCritical = url.includes('/user') || url.includes('/wallet')
        const isBrands = url.includes('/brands')
        // Don't log checkUserRegistration errors as they're expected for already registered users
        const isRegistrationCheck = url.includes('checkUserRegistration')
        if ((isCritical || isBrands) && !isRegistrationCheck) {
          console.error('API unavailable:', {
            url,
            baseURL: error.config?.baseURL,
            message: error.message,
            code: error.code,
            fullUrl: error.config?.baseURL ? `${error.config.baseURL}${url}` : url,
          })
        }
        return Promise.reject(error)
      }
      
      // Log other API errors (4xx, 5xx), but skip registration check errors
      const url = error.config?.url || ''
      const isRegistrationCheck = url.includes('checkUserRegistration')
      if (!isRegistrationCheck) {
        console.error('API Error:', {
          url: error.config?.url,
          status: error.response?.status,
          data: error.response?.data,
        })
      }
    }
    return Promise.reject(error)
  }
)
