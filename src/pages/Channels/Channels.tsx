import { useCallback, useMemo } from 'react'
import { useMutation } from '@tanstack/react-query'
import { viewport } from '@telegram-apps/sdk-react'
import cx from 'classnames'
// import { useTranslation } from 'react-i18next'
import {
  ADD_CHANNEL_MODAL,
  AddChannelModal,
} from '@/features/Modals/AddChannelModal/AddChannelModal'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { deleteChannel } from '@/shared/api'
// import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { useBackButton } from '@/shared/hooks/useBackButton'
import { Button } from '@/shared/ui/Button/Button'
import { Container } from '@/shared/ui/Container/Container'
import s from './Channels.module.scss'
import { ChannelCard } from './components/ChannelCard/ChannelCard'

export const Channels = () => {
  useBackButton()

  const { openModal, modalsQueue, closeModal } = useModalQueue()

  // const { t } = useTranslation([HOME_NAMESPACE])

  const { user: userInfo, refetchUserInfo } = useUserContext()

  const { mutate: deleteChannelMutate } = useMutation({
    mutationKey: ['deleteChannel'],
    mutationFn: deleteChannel,
    onSuccess: () => {
      refetchUserInfo()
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
      const isSureForDelete = confirm(
        'Are you sure you want to delete the channel?'
      )

      if (isSureForDelete) {
        deleteChannelMutate(channelId)
      }
    },
    [deleteChannelMutate]
  )

  return (
    <Container>
      <div
        className={cx(s.wrapper, {
          [s.full_screen]: viewport.isFullscreen(),
        })}
      >
        <h1 className={s.title}>Каналы</h1>

        <div className={s.channels_wrapper}>
          {userInfo?.channels.map((channel) => (
            <ChannelCard
              key={channel._id}
              {...channel}
              onRemove={() => handleDeleteChannelClick(channel._id)}
            />
          ))}
        </div>

        <Button onClick={handleAddChannelClick}>Добавить канал</Button>

        <AddChannelModal onAdd={refetchUserInfo} />
      </div>
    </Container>
  )
}
