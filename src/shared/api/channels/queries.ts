import { $api } from '../config'
import { IChannel } from './types'

enum ChannelsApiRoutes {
  Channels = '/channels',
  Channel = '/channels/:id',
}

export const getChannels = async () => {
  const { data } = await $api.get<IChannel[]>(ChannelsApiRoutes.Channels)
  return data
}

export const updateChannel = async (id: string, updatedParams: any) => {
  return $api.put(ChannelsApiRoutes.Channel.replace(':id', id), updatedParams)
}

export const deleteChannel = async (id: string) => {
  return $api.delete(ChannelsApiRoutes.Channel.replace(':id', id))
}

export const createChannel = async (
  channelData: Omit<IChannel, '_id' | '__v'>
) => {
  const { data } = await $api.post(ChannelsApiRoutes.Channels, channelData)
  return data
}
