import { $api } from './config'
import { IProject } from './types'
import { ApiRoutes } from '../constants/api'

export const getProjects = async () => {
  const { data } = await $api.get<IProject[]>(ApiRoutes.GetProjects)

  return data
}

export const getProject = async (id: string) => {
  const { data } = await $api.get<IProject>(`${ApiRoutes.GetProjects}/${id}`)

  return data
}
