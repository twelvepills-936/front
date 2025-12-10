import { retrieveLaunchParams } from '@telegram-apps/sdk-react'
import { $api } from '../config'
import { IBrand } from './types'

enum BrandsApiRoutes {
  GetBrands = '/brands',
  GetBrand = '/brands/:id',
  SaveBrand = '/brands/:id/save',
  UnsaveBrand = '/brands/:id/unsave',
}

export const getBrands = async (params?: {
  platform?: string
  location?: string
  theme?: string
  status?: string
  includeAll?: boolean // Include all brands, even without active tasks
}) => {
  try {
    const response = await $api.get<IBrand[] | { data: IBrand[] }>(BrandsApiRoutes.GetBrands, { 
      params: {
        ...params,
        // If includeAll is true, add it to params, otherwise don't send it
        ...(params?.includeAll ? { includeAll: true } : {}),
      }
    })
    
    // Axios automatically extracts data from response, so response.data is the actual API response
    const apiResponse = response.data
    
    // Get saved brands from localStorage to enrich the response
    const savedBrandsKey = 'saved_brands'
    const savedBrandsIds = JSON.parse(localStorage.getItem(savedBrandsKey) || '[]') as string[]
    
    console.log('getBrands: API response:', {
      params,
      responseCount: Array.isArray(apiResponse) ? apiResponse.length : (apiResponse as any)?.data?.length,
      savedBrandsIds,
      brands: Array.isArray(apiResponse) ? apiResponse : (apiResponse as any)?.data,
      firstBrand: Array.isArray(apiResponse) ? apiResponse[0] : (apiResponse as any)?.data?.[0],
    })
    
    // Enrich brands with is_saved from localStorage
    const enrichBrands = (brands: IBrand[]): IBrand[] => {
      return brands.map(brand => ({
        ...brand,
        is_saved: savedBrandsIds.includes(brand._id) || brand.is_saved || false,
      }))
    }
    
    // If API returns array directly, wrap it in { data: array }
    if (Array.isArray(apiResponse)) {
      return { data: enrichBrands(apiResponse) }
    }
    
    // If API returns { data: array }, return as is
    if (apiResponse && typeof apiResponse === 'object' && 'data' in apiResponse) {
      return { data: enrichBrands((apiResponse as { data: IBrand[] }).data) }
    }
    
    // Fallback: return empty array
    console.warn('Unexpected brands API response structure:', apiResponse)
    return { data: [] }
  } catch (error: any) {
    console.error('getBrands error:', {
      message: error.message,
      code: error.code,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      url: error.config?.url,
      baseURL: error.config?.baseURL,
      params,
    })
    // Re-throw the error so React Query can handle it
    throw error
  }
}

export const getBrand = async (id: string) => {
  const { data } = await $api.get<IBrand>(
    BrandsApiRoutes.GetBrand.replace(':id', id)
  )
  return data
}

export const saveBrand = async (id: string, userId?: string) => {
  // Try to get userId from parameter, then from initData, then from user context
  const { initData } = retrieveLaunchParams()
  const finalUserId = userId || initData?.user?.id?.toString()
  
  if (!finalUserId) {
    throw new Error('User ID is required. User not authenticated.')
  }

  const url = BrandsApiRoutes.SaveBrand.replace(':id', id)
  console.log('saveBrand API: Saving brand with id:', id, 'userId:', finalUserId, 'URL:', url)
  
  try {
    // Send userId in body for dev mode
    const response = await $api.post(url, { userId: finalUserId })
    console.log('saveBrand API: Success response:', response.data)
    // Return the brand data with is_saved: true
    return { ...response.data, is_saved: true }
  } catch (error: any) {
    const errorDetails = {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      url: error.config?.url,
      headers: error.config?.headers,
    }
    console.error('saveBrand API: Error details:', errorDetails)
    // Log the actual error message from backend
    if (error.response?.data) {
      console.error('saveBrand API: Backend error message:', JSON.stringify(error.response.data, null, 2))
    }
    throw error
  }
}

export const unsaveBrand = async (id: string, userId?: string) => {
  // Try to get userId from parameter, then from initData, then from user context
  const { initData } = retrieveLaunchParams()
  const finalUserId = userId || initData?.user?.id?.toString()
  
  if (!finalUserId) {
    throw new Error('User ID is required. User not authenticated.')
  }

  const url = BrandsApiRoutes.UnsaveBrand.replace(':id', id)
  console.log('unsaveBrand API: Unsaving brand with id:', id, 'userId:', finalUserId, 'URL:', url)
  
  try {
    // Send userId in body for dev mode
    const response = await $api.post(url, { userId: finalUserId })
    console.log('unsaveBrand API: Success response:', response.data)
    // Return the brand data with is_saved: false
    return { ...response.data, is_saved: false }
  } catch (error: any) {
    const errorDetails = {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      url: error.config?.url,
      headers: error.config?.headers,
    }
    console.error('unsaveBrand API: Error details:', errorDetails)
    // Log the actual error message from backend
    if (error.response?.data) {
      console.error('unsaveBrand API: Backend error message:', JSON.stringify(error.response.data, null, 2))
    }
    throw error
  }
}
