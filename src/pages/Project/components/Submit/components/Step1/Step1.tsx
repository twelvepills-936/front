import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import {
  ADD_CHANNEL_MODAL,
  AddChannelModal,
} from '@/features/Modals/ConnectModal/AddChannelModal'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { IChannel } from '@/shared/api/types'
import TestAvatar from '@/shared/assets/images/test-avatar.png'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { Button } from '@/shared/ui/Button/Button'
import { ProjectSelect } from '@/shared/ui/ProjectSelect/ProjectSelect'
import s from './Step1.module.scss'
interface Step1Props {
  channels: IChannel[]
  selectedChannel: IChannel | null
  onChannelSelect: (channel: IChannel) => void
  onNextStep: () => void
}

export const Step1: FC<Step1Props> = (props) => {
  const { channels, selectedChannel, onChannelSelect, onNextStep } = props

  const { t } = useTranslation(HOME_NAMESPACE)

  const { refetchUserInfo } = useUserContext()

  const { openModal } = useModalQueue()

  const handleCreateNewChannel = () => {
    openModal(ADD_CHANNEL_MODAL)
  }

  return (
    <div className={s.step_content}>
      <h2 className={s.title}>{t('select_channel', { ns: HOME_NAMESPACE })}</h2>
      <p className={s.sub_title}>
        {t('channel_verification_description', { ns: HOME_NAMESPACE })}
      </p>
      <div className={s.projects}>
        {channels.map((channel) => (
          <ProjectSelect
            key={channel._id}
            avatar={TestAvatar}
            onClick={() => onChannelSelect(channel)}
            platform={channel.platform}
            projectName={channel.name}
            selected={channel._id === selectedChannel?._id}
            variant={true}
          />
        ))}
        <button className={s.new_channel_btn} onClick={handleCreateNewChannel}>
          {t('new_channel', { ns: HOME_NAMESPACE })}
        </button>
      </div>
      {channels.length > 0 && (
        <div className={s.btn_block}>
          <Button className={s.send_btn} onClick={onNextStep}>
            {t('select_channel_button', { ns: HOME_NAMESPACE })}
          </Button>
        </div>
      )}
      <AddChannelModal onAdd={refetchUserInfo} />
    </div>
  )
}
