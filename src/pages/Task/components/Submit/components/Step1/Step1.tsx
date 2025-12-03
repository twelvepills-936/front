import { FC, useCallback, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router-dom'
import {
  ADD_CHANNEL_MODAL,
  AddChannelModal,
} from '@/features/Modals/AddChannelModal/AddChannelModal'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { IChannel } from '@/shared/api/channels'
import { submitStep } from '@/shared/api/tasks'
import TestAvatar from '@/shared/assets/images/test-avatar.png'
import { TASK_NAMESPACE } from '@/shared/constants/namespaces'
import { Button } from '@/shared/ui/Button/Button'
import { ProjectSelect } from '@/shared/ui/ProjectSelect/ProjectSelect'
import s from './Step1.module.scss'

interface Step1Props {
  channels: IChannel[]
  onCreate: () => void
  isTryedAgain: boolean
  proposalId?: string
}

export const Step1: FC<Step1Props> = (props) => {
  const { channels, onCreate } = props

  const [selectedChannel, setSelectedChannel] = useState<IChannel | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const { t } = useTranslation(TASK_NAMESPACE)

  const { id: taskId } = useParams()

  const { user } = useUserContext()

  const { openModal } = useModalQueue()

  const { mutate: submitStepMutate, isPending: isSubmittingStep } = useMutation(
    {
      mutationKey: ['submitStep'],
      mutationFn: ({ stepNumber, data }: { stepNumber: number; data: any }) =>
        submitStep(taskId!, stepNumber, data),
      onSuccess: () => {
        setErrorMessage(null)
        onCreate()
      },
      onError: (error: any) => {
        const errorMsg = error?.response?.data?.message || error?.message || 'Failed to submit step'
        setErrorMessage(errorMsg)
      },
    }
  )

  const handleCreateNewChannel = () => {
    openModal(ADD_CHANNEL_MODAL)
  }

  const handleCreateProposal = useCallback(() => {
    if (!selectedChannel || !user || !taskId) {
      return
    }

    submitStepMutate({
      stepNumber: 1,
      data: {
        channelId: selectedChannel?._id,
      },
    })
  }, [selectedChannel, user, taskId, submitStepMutate])

  return (
    <div className={s.step_content}>
      <h2 className={s.title}>{t('step1.title')}</h2>
      <p className={s.sub_title}>{t('step1.description')}</p>
      
      {errorMessage && (
        <div className={s.error_message}>
          ⚠️ {errorMessage}
        </div>
      )}
      
      <div className={s.projects}>
        {channels.map((channel) => (
          <ProjectSelect
            key={channel._id}
            avatar={TestAvatar}
            onClick={() => setSelectedChannel(channel)}
            platform={channel.platform}
            projectName={channel.name}
            selected={channel._id === selectedChannel?._id}
            variant={true}
          />
        ))}
        <button className={s.new_channel_btn} onClick={handleCreateNewChannel}>
          {t('step1.newChannel')}
        </button>
      </div>
      {channels.length > 0 && (
        <div className={s.btn_block}>
          <Button
            className={s.send_btn}
            isLoading={isSubmittingStep}
            onClick={handleCreateProposal}
          >
            {t('step1.selectChannelButton')}
          </Button>
        </div>
      )}
      <AddChannelModal onAdd={onCreate} />
    </div>
  )
}
