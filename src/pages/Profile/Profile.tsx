import { useCallback, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import {
  ADD_CHANNEL_MODAL,
  AddChannelModal,
} from '@/features/Modals/ConnectModal/AddChannelModal'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import BackButton from '@/shared/ui/BackButton/BackButton'
import { Button } from '@/shared/ui/Button/Button'
import { Channel } from './components/Channel/Channel'
import s from './Profile.module.scss'

export const Profile = () => {
  const { openModal, modalsQueue, closeModal } = useModalQueue()
  const { t } = useTranslation([HOME_NAMESPACE])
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

  return (
    <div className={s.wrapper}>
      <BackButton />
      <div className={s.header}>{t('channel', { ns: HOME_NAMESPACE })}</div>
      <div className={s.channel_wrapper}>
        <Channel />
        <Channel />
        <Channel />
      </div>
      <Button className={s.add_btn} onClick={handleMainButtonClick}>
        {t('addChannel', { ns: HOME_NAMESPACE })}
      </Button>
      <AddChannelModal />
    </div>
  )
}
