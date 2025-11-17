import { $api } from '../config'
import { IBrand } from './types'

enum BrandsApiRoutes {
  GetBrands = '/brands',
  GetBrand = '/brands/:id',
  SaveBrand = '/brands/:id/save',
  UnsaveBrand = '/brands/:id/unsave',
}

export const getBrands = (params?: {
  platform?: string
  location?: string
  theme?: string
}) => {
  return $api.get<IBrand[]>(BrandsApiRoutes.GetBrands, { params })
}

export const getBrand = async (id: string) => {
  const { data } = await $api.get<IBrand>(
    BrandsApiRoutes.GetBrand.replace(':id', id)
  )
  return data
}

export const saveBrand = async (id: string) => {
  const { data } = await $api.post(BrandsApiRoutes.SaveBrand.replace(':id', id))
  return data
}

export const unsaveBrand = async (id: string) => {
  const { data } = await $api.post(
    BrandsApiRoutes.UnsaveBrand.replace(':id', id)
  )
  return data
}
