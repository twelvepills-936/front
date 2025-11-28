import { retrieveLaunchParams } from '@telegram-apps/sdk-react'
import { $api } from '../config'
import * as ApiTypes from './types'

enum TasksApiRoutes {
  GetBrandTasks = '/tasks/brand/:id',
  GetTask = '/tasks/:id',
  GetUserTasks = '/tasks/user/list',
  StartTask = '/tasks/:id/start',
  SubmitStep = '/tasks/:id/steps/:stepNumber',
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
  }>(TasksApiRoutes.GetTask.replace(':id', taskId))

  return data
}

export const getUserTasks = (status?: string) => {
  return $api.get<ApiTypes.ITaskSubmission[]>(TasksApiRoutes.GetUserTasks, {
    params: { status },
  })
}

export const submitStep = (taskId: string, stepNumber: number, data: any) => {
  return $api.post<ApiTypes.ITaskSubmission>(
    TasksApiRoutes.SubmitStep.replace(':id', taskId).replace(
      ':stepNumber',
      stepNumber.toString()
    ),
    data,
    {
      params: {
        userId,
      },
    }
  )
}
