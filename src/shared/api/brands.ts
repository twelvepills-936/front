import { $api } from './config'

export interface IBrand {
  _id: string
  title: string
  description: string
  location: string
  theme: string
  image?: string
  platform: string
  status: string
  promoted: boolean
  is_saved: boolean
  createdAt: string
  updatedAt: string
}

export interface ITaskStep {
  step_number: number
  title: string
  description: string
  type: 'form' | 'file_upload' | 'link' | 'report'
  required: boolean
  fields?: {
    name: string
    type: string
    label: string
    required: boolean
    options?: string[]
  }[]
}

export interface ITask {
  _id: string
  brand: string | IBrand
  title: string
  description: string
  briefing?: string
  subscribers: number
  reward: number
  deadline: string
  rules: { text: string }[]
  steps: ITaskStep[]
  status: string
  createdAt: string
  updatedAt: string
}

export interface IStepData {
  step_number: number
  status: 'pending' | 'completed' | 'rejected'
  data: any
  submitted_at?: string
  reviewed_at?: string
  rejection_reason?: string
}

export interface ITaskSubmission {
  _id: string
  task: string
  profile: string
  status: 'in_progress' | 'pending_review' | 'completed' | 'rejected'
  steps_data: IStepData[]
  started_at: string
  completed_at?: string
  createdAt: string
  updatedAt: string
}

// API Brands
export const getBrands = (params?: {
  platform?: string
  location?: string
  theme?: string
}) => {
  return $api.get<IBrand[]>('/brands', { params })
}

export const getBrand = (id: string) => {
  return $api.get<IBrand>(`/brands/${id}`)
}

export const saveBrand = (id: string) => {
  return $api.post(`/brands/${id}/save`)
}

export const unsaveBrand = (id: string) => {
  return $api.post(`/brands/${id}/unsave`)
}

// API Tasks
export const getBrandTasks = (brandId: string) => {
  return $api.get<ITask[]>(`/tasks/brand/${brandId}`)
}

export const getTask = (taskId: string) => {
  return $api.get<{ task: ITask; submission: ITaskSubmission | null }>(
    `/tasks/${taskId}`
  )
}

export const getUserTasks = (status?: string) => {
  return $api.get<ITaskSubmission[]>('/tasks/user/list', {
    params: { status },
  })
}

export const startTask = (taskId: string) => {
  return $api.post<ITaskSubmission>(`/tasks/${taskId}/start`)
}

export const submitStep = (taskId: string, stepNumber: number, data: any) => {
  return $api.post<ITaskSubmission>(`/tasks/${taskId}/steps/${stepNumber}`, data)
}

