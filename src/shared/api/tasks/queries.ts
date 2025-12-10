import { retrieveLaunchParams } from '@telegram-apps/sdk-react'
import { $api } from '../config'
import * as ApiTypes from './types'

enum TasksApiRoutes {
  GetBrandTasks = '/tasks/brand/:id',
  GetTask = '/tasks/:id',
  GetUserTasks = '/tasks/user/list',
  SubmitStep = '/tasks/:id/steps/:stepNumber',
  CancelStep = '/tasks/:id/steps/:stepNumber',
  ApproveStep = '/tasks/:id/steps/:stepNumber/approve',
  RejectStep = '/tasks/:id/steps/:stepNumber/reject',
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
  
  const url = TasksApiRoutes.SubmitStep.replace(':id', taskId).replace(
    ':stepNumber',
    stepNumber.toString()
  )
  
  console.log('submitStep API: Submitting step', {
    taskId,
    stepNumber,
    data,
    url,
    userId,
  })
  
  const { data: response } = await $api.post<ApiTypes.ITaskSubmission>(
    url,
    data,
    config
  )
  
  console.log('submitStep API: Response received', {
    response,
    stepsData: response?.steps_data,
    step1Status: response?.steps_data?.[0]?.status,
  })
  
  return response
}


export const cancelStep = async (taskId: string, stepNumber: number) => {
  // Get userId dynamically to ensure it's available
  const { initData } = retrieveLaunchParams()
  const finalUserId = initData?.user?.id?.toString()

  if (!finalUserId) {
    const error = new Error('User ID is required. User not authenticated.')
    console.error('cancelStep API: No userId available', {
      taskId,
      stepNumber,
      initData,
    })
    throw error
  }

  let url = TasksApiRoutes.CancelStep.replace(':id', taskId).replace(
    ':stepNumber',
    stepNumber.toString()
  )

  // Add userId as query parameter in URL
  const urlWithParams = `${url}?userId=${encodeURIComponent(finalUserId)}`

  console.log('cancelStep API: Cancelling step', {
    taskId,
    stepNumber,
    url,
    urlWithParams,
    userId: finalUserId,
  })

  try {
    const { data: response } = await $api.delete<ApiTypes.ITaskSubmission>(
      urlWithParams
    )

    console.log('cancelStep API: Step cancelled successfully', {
      response,
      stepsData: response?.steps_data,
    })

    return response
  } catch (error: any) {
    console.error('cancelStep API: Error cancelling step', {
      message: error.message,
      code: error.code,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      url: error.config?.url,
      taskId,
      stepNumber,
      userId: finalUserId,
    })
    throw error
  }
}

/**
 * Approve a step (for admin panel)
 * @param taskId - Task ID
 * @param stepNumber - Step number to approve
 * @param adminUserId - Admin user ID (optional, for admin panel)
 * @returns Updated task submission
 */
export const approveStep = async (taskId: string, stepNumber: number, adminUserId?: string) => {
  const config: any = {
    headers: {
      'Content-Type': 'application/json',
    },
  }

  // If adminUserId is provided, send it in params (for admin panel)
  if (adminUserId) {
    config.params = {
      adminUserId,
    }
  } else if (userId) {
    config.params = {
      userId,
    }
  }

  const url = TasksApiRoutes.ApproveStep.replace(':id', taskId).replace(
    ':stepNumber',
    stepNumber.toString()
  )

  console.log('approveStep API: Approving step', {
    taskId,
    stepNumber,
    url,
    adminUserId,
  })

  const { data: response } = await $api.post<ApiTypes.ITaskSubmission>(
    url,
    {},
    config
  )

  console.log('approveStep API: Step approved', {
    response,
    stepsData: response?.steps_data,
  })

  return response
}

/**
 * Reject a step (for admin panel)
 * @param taskId - Task ID
 * @param stepNumber - Step number to reject
 * @param rejectionReason - Reason for rejection
 * @param adminUserId - Admin user ID (optional, for admin panel)
 * @returns Updated task submission
 */
export const rejectStep = async (
  taskId: string,
  stepNumber: number,
  rejectionReason: string,
  adminUserId?: string
) => {
  const config: any = {
    headers: {
      'Content-Type': 'application/json',
    },
  }

  // If adminUserId is provided, send it in params (for admin panel)
  if (adminUserId) {
    config.params = {
      adminUserId,
    }
  } else if (userId) {
    config.params = {
      userId,
    }
  }

  const url = TasksApiRoutes.RejectStep.replace(':id', taskId).replace(
    ':stepNumber',
    stepNumber.toString()
  )

  console.log('rejectStep API: Rejecting step', {
    taskId,
    stepNumber,
    rejectionReason,
    url,
    adminUserId,
  })

  const { data: response } = await $api.post<ApiTypes.ITaskSubmission>(
    url,
    { rejectionReason },
    config
  )

  console.log('rejectStep API: Step rejected', {
    response,
    stepsData: response?.steps_data,
  })

  return response
}