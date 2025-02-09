import { FC, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { retrieveLaunchParams } from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import {
  platformOptions,
  useOptionsInterest,
  useOptionsLocation,
} from '@/pages/Home/mock'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import { createChannel } from '@/shared/api'
import CloseIcon from '@/shared/assets/icons/ref_modal-icon.svg'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { Button } from '@/shared/ui/Button/Button'
import Modal from '@/shared/ui/Modal'
import { SortType } from '@/shared/ui/SortType/SortType'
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
  const [platformType, setPlatformType] = useState<string>('Telegram')
  const [type, setType] = useState<string>('Personal blog')
  const [theme, setTheme] = useState<string>('Design')
  const [location, setLocation] = useState<string>('Dubai')
  const [openSortType, setOpenSortType] = useState<string | null>(null)

  const { closeModal } = useModalQueue()

  const { initData } = retrieveLaunchParams()

  const { t } = useTranslation([HOME_NAMESPACE])

  const { mutate: addChannelMutate, isPending: isChannelAdding } = useMutation({
    mutationKey: ['addChannel'],
    mutationFn: createChannel,
    onSuccess: () => {
      alert('Your channel successfully added !')

      onAdd()

      closeModal(ADD_CHANNEL_MODAL)

      setChannelName('')
      setLinkValue('')
      setPlatformType('Telegram')
      setType('Personal blog')
      setTheme('Design')
      setLocation('Dubai')
    },
  })

  const optionsInterest = useOptionsInterest()

  const optionsLocation = useOptionsLocation()

  const addChannelClick = () => {
    if (!initData?.user?.id) {
      return
    }

    addChannelMutate({
      name: channelName,
      url: linkValue,
      platform: platformType,
      type,
      interests: [theme],
      location,
      ownerId: initData.user.id.toString(),
      language: 'en',
    })
  }

  const handleToggle = (sortType: string) => {
    setOpenSortType(openSortType === sortType ? null : sortType)
  }

  return (
    <Modal
      hapticOnClose={false}
      modalClass={s.modal}
      name={ADD_CHANNEL_MODAL}
      withHapticFeedback
    >
      <div className={s.wrapper}>
        <div className={s.content}>
          <p className={s.title}>About</p>
        </div>
        <div className={s.types}>
          <div className={s.card}>
            <div className={s.type_item}>
              <span className={s.title_item}>Channel</span>
              <input
                className={s.form_input}
                onChange={(evt) => setChannelName(evt.target.value)}
                placeholder="Name"
                value={channelName}
              />
            </div>
            <div className={s.line} />
            <div className={s.type_item}>
              <span className={s.title_item}>Platform</span>
              <SortType
                activeOption={platformType}
                onChange={(option) => setPlatformType(option)}
                options={platformOptions}
                isOpen={openSortType === 'platform'}
                onToggle={() => handleToggle('platform')}
              />
            </div>
            <div className={s.line} />
            <div className={s.type_item}>
              <span className={s.title_item}>Link</span>
              <input
                className={s.form_input}
                onChange={(evt) => setLinkValue(evt.target.value)}
                placeholder="https://..."
                value={linkValue}
              />
            </div>
          </div>
        </div>
        <p className={s.sub_title}>Settings</p>
        <div className={s.types}>
          <div className={s.card}>
            {/* <div className={s.type_item}>
              <span className={s.title_item}>Type</span>
              <SortType
                activeOption={type}
                onChange={(option) => {
                  setType(option)
                  setOpenSortType(null)
                }}
                options={optionsInterest}
                isOpen={openSortType === 'type'}
                onToggle={() => handleToggle('type')}
              />
            </div> */}

            <div className={s.type_item}>
              <span className={s.title_item}>Theme</span>
              <SortType
                activeOption={theme || t('theme', { ns: HOME_NAMESPACE })}
                isOpen={openSortType === 'theme'}
                onChange={(value) => {
                  setTheme(value)
                  setOpenSortType(null)
                }}
                onToggle={() => handleToggle('theme')}
                options={optionsInterest}
              />
            </div>
            <div className={s.line} />
            <div className={s.type_item}>
              <span className={s.title_item}>Location</span>
              <SortType
                activeOption={location || t('location', { ns: HOME_NAMESPACE })}
                isOpen={openSortType === 'location'}
                onChange={(value) => {
                  setLocation(value)
                  setOpenSortType(null)
                }}
                onToggle={() => handleToggle('location')}
                options={optionsLocation}
              />
            </div>
          </div>
        </div>
        <Button className={s.add_btn} onClick={addChannelClick}>
          {isChannelAdding ? 'Loading...' : 'Add channel'}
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
