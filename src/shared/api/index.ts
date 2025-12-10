import { $api } from './config'
import {
  IProject,
  IUser,
  IChannel,
  WithdrawParams,
  IProposal,
  UpdateChannelParams,
  ProposalRes,
} from './types'
import { ApiRoutes } from '../constants/api'

export * from './brands/queries'

export const getProjects = async (params?: {
  theme?: string
  location?: string
  platform?: string
  sortBy?: string
  sortOrder?: string
}) => {
  const { data } = await $api.get<IProject[]>(ApiRoutes.GetProjects, { params })

  return data
}

export const getProject = async (id: string) => {
  const { data } = await $api.get<IProject>(`${ApiRoutes.GetProjects}/${id}`)

  return data
}

/**
 * Check and register user if not already registered.
 * 
 * IMPORTANT: On backend, when creating a new user, ensure xp/rating is set to 0 by default.
 * Example (MongoDB/Mongoose):
 *   const newUser = new User({ ...userData, xp: 0, rating: 0 });
 * 
 * Example (SQL):
 *   INSERT INTO users (..., xp, rating) VALUES (..., 0, 0);
 */
export const checkUserRegistration = async () => {
  const { data } = await $api.get(ApiRoutes.CheckUserRegistration)
  localStorage.setItem('isRegistered', 'true')

  return data
}

export const getUser = async () => {
  const { data } = await $api.get<IUser>(ApiRoutes.GetUserInfo)

  return data
}

export const deleteChannel = async (id: string) => {
  const { data } = await $api.delete(ApiRoutes.Channels + `/${id}`)

  return data
}

export const createChannel = async (channel: Omit<IChannel, '_id' | '__v'>) => {
  const { data } = await $api.post(ApiRoutes.Channels, {
    ...channel,
  })

  return data
}

export const updateChannel = async (params: UpdateChannelParams) => {
  const { _id, ...updatedParams } = params

  const { data } = await $api.put(ApiRoutes.Channels + `/${_id}`, updatedParams)

  return data
}

export const getUserWallet = async (userId: string) => {
  const { data } = await $api.get(ApiRoutes.Wallet + userId)

  return data
}

export const createWithdrawal = async (params: WithdrawParams) => {
  const { userId, ...body } = params

  const { data } = await $api.post(ApiRoutes.Wallet + userId + '/withdraw', {
    ...body,
  })

  return data
}

export const getProposalById = async (id: string) => {
  const { data } = await $api.get(ApiRoutes.Proposals + '/' + id)

  return data
}

export const createProposal = async (
  proposalBody: Omit<
    IProposal,
    '_id' | 'status' | 'submitAt' | 'erid' | 'deadline' | 'attachments'
  >
) => {
  const { data } = await $api.post(ApiRoutes.Proposals, proposalBody)

  return data
}

// Deprecated: Use submitStep from tasks API instead
// export const updateProposalAttachments = async (
//   id: string,
//   attachments: UpdateProposalAttachmentsParams
// ) => { ... }

// Deprecated: Use submitStep(taskId, 3, { postUrl, notes }) instead
export const publishProposal = async (id: string) => {
  const { data } = await $api.post(ApiRoutes.ProposalPublish.replace(':id', id))

  return data
}

export const cancelProposalStep = async (id: string) => {
  const { data } = await $api.post(
    ApiRoutes.ProposalCancelStep.replace(':id', id)
  )

  return data
}

export const saveProject = async (projectId: string) => {
  const { data } = await $api.post(
    ApiRoutes.SaveProject.replace(':id', projectId)
  )

  return data
}

export const unSaveProject = async (projectId: string) => {
  const { data } = await $api.post(
    ApiRoutes.UnSaveProject.replace(':id', projectId)
  )

  return data
}

export const getSubmittedProposals = async () => {
  const { data } = await $api.get<ProposalRes[]>(ApiRoutes.SubmittedProposals)

  return data
}

export const getProposalByProjectId = async (projectId: string) => {
  const { data } = await $api.get<IProposal>(
    ApiRoutes.ProposalByProjectId.replace(':id', projectId)
  )

  return data
}

export const updateProposalChannel = async (params: {
  id: string
  channelId: string
}) => {
  const { id, channelId } = params

  const { data } = await $api.put(
    ApiRoutes.UpdateProposalChannel.replace(':id', id),
    {
      channelId,
    }
  )

  return data
}
