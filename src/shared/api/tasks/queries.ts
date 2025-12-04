import { retrieveLaunchParams } from '@telegram-apps/sdk-react'
import { $api } from '../config'
import * as ApiTypes from './types'

enum TasksApiRoutes {
  GetBrandTasks = '/tasks/brand/:id',
  GetTask = '/tasks/:id',
  GetUserTasks = '/tasks/user/list',
  SubmitStep = '/tasks/:id/steps/:stepNumber',
  CancelStep = '/tasks/:id/steps/:stepNumber',
}

const { initData } = retrieveLaunchParams()
const userId = initData?.user?.id

export const getBrandTasks = (brandId: string) => {
  return $api.get<ApiTypes.ITask[]>(
    TasksApiRoutes.GetBrandTasks.replace(':id', brandId)
  )
}

export const getTask = async (taskId: string) => {
  const { data } = await $api.get<{
    task: ApiTypes.ITask
    submission: ApiTypes.ITaskSubmission | null
  }>(TasksApiRoutes.GetTask.replace(':id', taskId), {
    params: {
      userId,
    },
  })

  return data
}

export const getUserTasks = (status?: string) => {
  return $api.get<ApiTypes.ITaskSubmission[]>(TasksApiRoutes.GetUserTasks, {
    params: { status },
  })
}

export const submitStep = async (taskId: string, stepNumber: number, data: any) => {
  const config: any = {
    params: {
      userId,
    },
  }
  
  // If data is FormData, let axios handle Content-Type automatically
  // Otherwise, ensure JSON content type
  if (!(data instanceof FormData)) {
    config.headers = {
      'Content-Type': 'application/json',
    }
  }
  
  const { data: response } = await $api.post<ApiTypes.ITaskSubmission>(
    TasksApiRoutes.SubmitStep.replace(':id', taskId).replace(
      ':stepNumber',
      stepNumber.toString()
    ),
    data,
    config
  )
  
  return response
}


export const cancelStep = async (taskId: string, stepNumber: number) => {
  const { data: response } = await $api.delete<ApiTypes.ITaskSubmission>(
    TasksApiRoutes.CancelStep.replace(':id', taskId).replace(
      ':stepNumber',
      stepNumber.toString()
    ),
    {
      params: {
        userId,
      },
    }
  )

  return response
}