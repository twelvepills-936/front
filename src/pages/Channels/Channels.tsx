import { useCallback, useMemo } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { retrieveLaunchParams } from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import {
  ADD_CHANNEL_MODAL,
  AddChannelModal,
} from '@/features/Modals/AddChannelModal/AddChannelModal'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { getChannels, deleteChannel } from '@/shared/api/channels'
import { CHANNELS_NAMESPACE } from '@/shared/constants/namespaces'
import { useBackButton } from '@/shared/hooks/useBackButton'
import { Button } from '@/shared/ui/Button/Button'
import { Container } from '@/shared/ui/Container/Container'
import s from './Channels.module.scss'
import { ChannelCard } from './components/ChannelCard/ChannelCard'

export const Channels = () => {
  useBackButton()

  const { openModal, modalsQueue, closeModal } = useModalQueue()
  const { user } = useUserContext()
  const { initData } = retrieveLaunchParams()

  const { t } = useTranslation([CHANNELS_NAMESPACE])

  const { data: channels, refetch: refetchChannels } = useQuery({
    queryKey: ['channels'],
    queryFn: getChannels,
  })

  // Filter channels to show only current user's channels
  const userChannels = useMemo(() => {
    if (!channels || !channels.length) {
      return []
    }

    // Get current user ID - ownerId is stored as Telegram user ID (string)
    // Try from initData first (as that's what's used when creating channels), then from user context
    const currentUserId = initData?.user?.id?.toString() || user?.telegram_id || user?._id

    if (!currentUserId) {
      return []
    }

    // Filter channels by ownerId matching current user's Telegram ID
    return channels.filter((channel) => {
      // ownerId is stored as string (Telegram user ID)
      const channelOwnerId = channel.ownerId?.toString()
      const userId = currentUserId.toString()
      return channelOwnerId === userId
    })
  }, [channels, user, initData])

  const { mutate: deleteChannelMutate } = useMutation({
    mutationKey: ['deleteChannel'],
    mutationFn: deleteChannel,
    onSuccess: () => {
      refetchChannels()
    },
  })

  const isModalOpened = useMemo(() => {
    return modalsQueue.some(({ name }) => name === ADD_CHANNEL_MODAL)
  }, [modalsQueue])

  const handleAddChannelClick = useCallback(() => {
    if (isModalOpened) {
      closeModal(ADD_CHANNEL_MODAL)

      return
    }

    openModal(ADD_CHANNEL_MODAL)
  }, [closeModal, isModalOpened, openModal])

  const handleDeleteChannelClick = useCallback(
    (channelId: string) => {
      // eslint-disable-next-line no-restricted-globals
      const isSureForDelete = confirm(t('deleteConfirm'))

      if (isSureForDelete) {
        deleteChannelMutate(channelId)
      }
    },
    [deleteChannelMutate, t]
  )

  return (
    <Container>
      <div className={s.wrapper}>
        <h1 className={s.title}>{t('title')}</h1>

        <div className={s.channels_wrapper}>
          {userChannels.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px', color: 'var(--tg-theme-hint-color)' }}>
              {t('noChannels') || 'У вас пока нет каналов'}
            </div>
          ) : (
            userChannels.map((channel) => (
              <ChannelCard
                key={channel._id}
                {...channel}
                onRemove={() => handleDeleteChannelClick(channel._id)}
              />
            ))
          )}
        </div>

        <Button onClick={handleAddChannelClick}>{t('addChannel')}</Button>

        <AddChannelModal onAdd={refetchChannels} />
      </div>
    </Container>
  )
}
