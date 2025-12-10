import { FC, useMemo, useState } from 'react'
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

  const [channelLink, setChannelLink] = useState<string>('')
  const [platformType, setPlatformType] = useState<Option | null>(platforms[0])
  const [type, setType] = useState<string>('Personal blog')
  const [, setTheme] = useState<Option | null>(null)
  const [location, setLocation] = useState<Option | null>(null)

  const { closeModal } = useModalQueue()

  const { initData } = retrieveLaunchParams()

  const { t } = useTranslation([CHANNELS_NAMESPACE, COMMON_NAMESPACE])

  const queryClient = useQueryClient()

  const { mutate: addChannelMutate, isPending: isChannelAdding } = useMutation({
    mutationKey: ['addChannel'],
    mutationFn: createChannel,
    onSuccess: () => {
      sendMetrikaGoal(MetrikaGoals.CHANNEL_ADDED, {
        platform: platformType?.value,
        channelLink
      })

      alert(t('common.channelSuccessfullyAdded', { ns: COMMON_NAMESPACE }))

      onAdd()

      queryClient.invalidateQueries({ queryKey: ['channels'] })

      setChannelLink('')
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

    if (!channelLink.trim()) {
      alert(t('addChannelModal.linkRequired', { ns: CHANNELS_NAMESPACE }))
      return
    }

    // Extract channel name from URL if possible, otherwise use the link
    const extractChannelName = (link: string): string => {
      try {
        const url = new URL(link)
        const pathname = url.pathname.replace(/^\//, '').replace(/\/$/, '')
        return pathname || link
      } catch {
        // If it's not a valid URL, try to extract from common patterns
        const match = link.match(/(?:https?:\/\/)?(?:www\.)?[^\/]+\/([^\/\?]+)/)
        return match ? match[1] : link
      }
    }

    const channelName = extractChannelName(channelLink)

    addChannelMutate({
      name: channelName,
      url: channelLink.trim(),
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

  // Get placeholder based on selected platform
  const linkPlaceholder = useMemo(() => {
    const platform = platformType?.value as keyof typeof platformURLs
    if (!platform || !platformURLs[platform]) {
      return t('addChannelModal.linkPlaceholder', { ns: CHANNELS_NAMESPACE })
    }

    const baseUrl = platformURLs[platform]
    const examples: Record<string, string> = {
      telegram: 'https://t.me/channelname',
      vk: 'https://vk.com/username',
      tiktok: 'https://www.tiktok.com/@username',
      youtube: 'https://www.youtube.com/@channelname',
      instagram: 'https://www.instagram.com/username',
    }

    return examples[platform] || baseUrl + 'username'
  }, [platformType, t])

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
                onChange={(value) => {
                  setPlatformType(value)
                  setChannelLink('') // Clear link when platform changes
                }}
                options={platforms}
                placeholder={t('common.platform', { ns: COMMON_NAMESPACE })}
                value={platformType}
              />
            </div>

            <div className={s.line} />

            <div className={s.type_item}>
              <span className={s.title_item}>
                {t('addChannelModal.link', { ns: CHANNELS_NAMESPACE })}
              </span>
              <input
                className={s.form_input}
                onChange={(evt) => setChannelLink(evt.target.value)}
                placeholder={linkPlaceholder}
                value={channelLink}
                type="url"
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
