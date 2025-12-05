import { FC, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { retrieveLaunchParams } from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import { createChannel } from '@/shared/api/channels'
import CloseIcon from '@/shared/assets/icons/ref_modal-icon.svg'
import {
  CHANNELS_NAMESPACE,
  COMMON_NAMESPACE,
} from '@/shared/constants/namespaces'
import { platforms, platformURLs } from '@/shared/constants/platforms'
import { Button } from '@/shared/ui/Button/Button'
import Modal from '@/shared/ui/Modal'
import { Select, Option } from '@/shared/ui/Select/Select'
import { sendMetrikaGoal, MetrikaGoals } from '@/shared/utils/metrika'
import s from './AddChannelModal.module.scss'

export const ADD_CHANNEL_MODAL = 'ADD_CHANNEL_MODAL'

interface AddChannelModalProps {
  onClick?: () => void
  onAdd: () => void
}

export const AddChannelModal: FC<AddChannelModalProps> = (props) => {
  const { onClick, onAdd } = props

  const [channelName, setChannelName] = useState<string>('')
  const [, setLinkValue] = useState<string>('')
  const [platformType, setPlatformType] = useState<Option | null>(platforms[0])
  const [type, setType] = useState<string>('Personal blog')
  const [, setTheme] = useState<Option | null>(null)
  const [location, setLocation] = useState<Option | null>(null)

  const { closeModal, openModal } = useModalQueue()

  const { initData } = retrieveLaunchParams()

  const { t } = useTranslation([CHANNELS_NAMESPACE, COMMON_NAMESPACE])

  const queryClient = useQueryClient()

  const { mutate: addChannelMutate, isPending: isChannelAdding } = useMutation({
    mutationKey: ['addChannel'],
    mutationFn: createChannel,
    onSuccess: () => {
      sendMetrikaGoal(MetrikaGoals.CHANNEL_ADDED, {
        platform: platformType?.value,
        channelName
      })

      alert(t('common.channelSuccessfullyAdded', { ns: COMMON_NAMESPACE }))

      onAdd()

      queryClient.invalidateQueries({ queryKey: ['channels'] })

      setChannelName('')
      setLinkValue('')
      setPlatformType(platforms[0])
      setType('Personal blog')
      setTheme(null)
      setLocation(null)

      closeModal(ADD_CHANNEL_MODAL)
    },
  })

  const handleOpenModal = () => {
    sendMetrikaGoal(MetrikaGoals.CHANNEL_ADD_CLICK)
  }

  const addChannelClick = () => {
    if (!initData?.user?.id) {
      return
    }

    const url =
      platformURLs[platformType?.value as keyof typeof platformURLs] +
      channelName

    addChannelMutate({
      name: channelName,
      url,
      platform: platformType?.value || '',
      type,
      interests: ['all'],
      location: location?.value || '',
      ownerId: initData.user.id.toString(),
      language: 'en',
    })
  }

  const handleClose = () => {
    setPlatformType(platforms[0])
    onClick?.()
    closeModal(ADD_CHANNEL_MODAL)
  }

  return (
    <Modal hapticOnClose={false} name={ADD_CHANNEL_MODAL} onOpen={handleOpenModal} withHapticFeedback>
      <div className={s.wrapper}>
        <div className={s.content}>
          <p className={s.title}>
            {t('addChannelModal.title', { ns: CHANNELS_NAMESPACE })}
          </p>
        </div>
        <div className={s.types}>
          <div className={s.card}>
            <div className={s.type_item}>
              <span className={s.title_item}>
                {t('addChannelModal.socialNetwork', { ns: CHANNELS_NAMESPACE })}
              </span>
              <Select
                onChange={(value) => setPlatformType(value)}
                options={platforms}
                placeholder={t('common.platform', { ns: COMMON_NAMESPACE })}
                value={platformType}
              />
            </div>

            <div className={s.line} />

            <div className={s.type_item}>
              <span className={s.title_item}>
                {t('addChannelModal.login', { ns: CHANNELS_NAMESPACE })}
              </span>
              <input
                className={s.form_input}
                onChange={(evt) => setChannelName(evt.target.value)}
                placeholder={t('common.name', { ns: COMMON_NAMESPACE })}
                value={channelName}
              />
            </div>
          </div>
        </div>

        <Button className={s.add_btn} onClick={addChannelClick}>
          {isChannelAdding
            ? t('common.loading', { ns: COMMON_NAMESPACE })
            : t('addChannel', { ns: CHANNELS_NAMESPACE })}
        </Button>
        <div className={s.close_btn} onClick={handleClose}>
          <CloseIcon />
        </div>
      </div>
    </Modal>
  )
}
