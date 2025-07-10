import { useCallback, useMemo } from 'react'
import { useMutation } from '@tanstack/react-query'
import { viewport } from '@telegram-apps/sdk-react'
import Lottie from 'lottie-react'
import { useTranslation } from 'react-i18next'
import {
  ADD_CHANNEL_MODAL,
  AddChannelModal,
} from '@/features/Modals/ConnectModal/AddChannelModal'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { deleteChannel, updateChannel } from '@/shared/api'
import { UpdateChannelParams } from '@/shared/api/types'
import FaceBasePlaceholder from '@/shared/assets/icons/facebase_placeholder.svg'
import ChannelsLottieAnimation from '@/shared/assets/images/lottie/channelsLottie.json'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { useSettingsButton } from '@/shared/hooks/useSettingsButton'
import BackButton from '@/shared/ui/BackButton/BackButton'
import { Button } from '@/shared/ui/Button/Button'
import { ChannelBlock } from './components/ChannelBlock/ChannelBlock'
import s from './Profile.module.scss'

export const Profile = () => {
  useSettingsButton()

  const { openModal, modalsQueue, closeModal } = useModalQueue()

  const { t } = useTranslation([HOME_NAMESPACE])

  const { user: userInfo, refetchUserInfo } = useUserContext()

  const { mutate: updateChannelMutate } = useMutation({
    mutationKey: ['updateChannel'],
    mutationFn: updateChannel,
    onSuccess: () => {
      alert('Your Channel Info has been successfully updated !')
      refetchUserInfo()
    },
  })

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

  const handleMainButtonClick = useCallback(() => {
    if (isModalOpened) {
      closeModal(ADD_CHANNEL_MODAL)

      return
    }

    openModal(ADD_CHANNEL_MODAL)
  }, [closeModal, isModalOpened, openModal])

  const handleUpdateChanneClick = useCallback(
    (params: UpdateChannelParams) => {
      updateChannelMutate(params)
    },
    [updateChannelMutate]
  )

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
    <div
      className={`${s.wrapper} ${viewport.isFullscreen() ? s.full_screen : ''}`}
    >
      <BackButton />

      <div className={s.header_wrapper}>
        <Lottie
          animationData={ChannelsLottieAnimation}
          autoplay={true}
          loop={true}
          style={{ width: 80, height: 80 }}
        />
        <div className={s.header_info_wrapper}>
          <div className={s.title}>
            {t('profile.channels', { ns: HOME_NAMESPACE })}
          </div>
          <p className={s.description}>
            {t('profile.channelsDescription', { ns: HOME_NAMESPACE })}
          </p>
        </div>

        <Button className={s.add_btn} onClick={handleMainButtonClick}>
          {t('addChannel', { ns: HOME_NAMESPACE })}
        </Button>
      </div>

      {userInfo && userInfo.channels.length > 0 ? (
        <>
          <div className={s.title} style={{ fontSize: '24px' }}>
            {t('profile.myChannels', { ns: HOME_NAMESPACE })}
          </div>
          <div className={s.channel_wrapper}>
            {userInfo?.channels.map((channel) => (
              <ChannelBlock
                onDelete={() => handleDeleteChannelClick(channel._id)}
                onUpdate={handleUpdateChanneClick}
                {...channel}
                key={channel._id}
              />
            ))}
          </div>
        </>
      ) : (
        <div className={s.empty_channels}>
          <FaceBasePlaceholder />
          <p className={s.empty_channels_description}>
            {t('profile.noChannelsMessage', { ns: HOME_NAMESPACE })}
          </p>
        </div>
      )}

      <AddChannelModal onAdd={refetchUserInfo} />
    </div>
  )
}
