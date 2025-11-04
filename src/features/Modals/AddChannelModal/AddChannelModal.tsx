import { FC, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { retrieveLaunchParams } from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import { createChannel } from '@/shared/api'
import CloseIcon from '@/shared/assets/icons/ref_modal-icon.svg'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { Button } from '@/shared/ui/Button/Button'
import Modal from '@/shared/ui/Modal'
import { Select, Option } from '@/shared/ui/Select/Select'
import s from './AddChannelModal.module.scss'

export const ADD_CHANNEL_MODAL = 'ADD_CHANNEL_MODAL'

interface AddChannelModalProps {
  onClick?: () => void
  onAdd: () => void
}

export const AddChannelModal: FC<AddChannelModalProps> = (props) => {
  const { onClick, onAdd } = props

  const [channelName, setChannelName] = useState<string>('')
  const [linkValue, setLinkValue] = useState<string>('')
  const [platformType, setPlatformType] = useState<Option | null>(null)
  const [type, setType] = useState<string>('Personal blog')
  const [theme, setTheme] = useState<Option | null>(null)
  const [location, setLocation] = useState<Option | null>(null)

  const { closeModal } = useModalQueue()

  const { initData } = retrieveLaunchParams()

  const { t } = useTranslation([HOME_NAMESPACE])

  const { mutate: addChannelMutate, isPending: isChannelAdding } = useMutation({
    mutationKey: ['addChannel'],
    mutationFn: createChannel,
    onSuccess: () => {
      alert(t('channelSuccessfullyAdded', { ns: HOME_NAMESPACE }))

      onAdd()

      closeModal(ADD_CHANNEL_MODAL)

      setChannelName('')
      setLinkValue('')
      setPlatformType(null)
      setType('Personal blog')
      setTheme(null)
      setLocation(null)
    },
  })

  const addChannelClick = () => {
    if (!initData?.user?.id) {
      return
    }

    addChannelMutate({
      name: channelName,
      url: linkValue,
      platform: platformType?.value || '',
      type,
      interests: [theme?.value || ''],
      location: location?.value || '',
      ownerId: initData.user.id.toString(),
      language: 'en',
    })
  }

  return (
    <Modal hapticOnClose={false} name={ADD_CHANNEL_MODAL} withHapticFeedback>
      <div className={s.wrapper}>
        <div className={s.content}>
          <p className={s.title}>Новый канал</p>
        </div>
        <div className={s.types}>
          <div className={s.card}>
            <div className={s.type_item}>
              <span className={s.title_item}>Логин</span>
              <input
                className={s.form_input}
                onChange={(evt) => setChannelName(evt.target.value)}
                placeholder={t('name', { ns: HOME_NAMESPACE })}
                value={channelName}
              />
            </div>
            <div className={s.line} />
            <div className={s.type_item}>
              <span className={s.title_item}>Социальная сеть</span>
              <Select
                onChange={(value) => setPlatformType(value)}
                options={[]}
                placeholder={t('platform', { ns: HOME_NAMESPACE })}
                value={platformType}
              />
            </div>
          </div>
        </div>

        <Button className={s.add_btn} onClick={addChannelClick}>
          {isChannelAdding
            ? t('loading', { ns: HOME_NAMESPACE })
            : 'Добавить канал'}
        </Button>
        <div
          className={s.close_btn}
          onClick={() => {
            onClick?.()
            closeModal(ADD_CHANNEL_MODAL)
          }}
        >
          <CloseIcon />
        </div>
      </div>
    </Modal>
  )
}
