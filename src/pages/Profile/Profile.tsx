import { useCallback, useMemo } from 'react'
import {
  CONNECT_MODAL,
  ConnectModal,
} from '@/features/Modals/ConnectModal/ConnectModal'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import BackButton from '@/shared/ui/BackButton/BackButton'
import MainButton from '@/shared/ui/MainButton/MainButton'
import { Channel } from './components/Channel/Channel'
import s from './Profile.module.scss'

export const Profile = () => {
  const { openModal, modalsQueue, closeModal } = useModalQueue()

  const isModalOpened = useMemo(() => {
    return modalsQueue.some(({ name }) => name === CONNECT_MODAL)
  }, [modalsQueue])

  const handleMainButtonClick = useCallback(() => {
    if (isModalOpened) {
      closeModal(CONNECT_MODAL)

      return
    }

    openModal(CONNECT_MODAL)
  }, [closeModal, isModalOpened, openModal])

  return (
    <div className={s.wrapper}>
      <BackButton />
      <div className={s.header}>Channels</div>
      <div className={s.channel_wrapper}>
        <Channel />
        <Channel />
        <Channel />
      </div>
      <MainButton
        onClick={handleMainButtonClick}
        text={isModalOpened ? 'Close' : 'Connect'}
      />
      <ConnectModal />
    </div>
  )
}
