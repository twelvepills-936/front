import { FC, useCallback, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import {
  ADD_CHANNEL_MODAL,
  AddChannelModal,
} from '@/features/Modals/AddChannelModal/AddChannelModal'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { IChannel } from '@/shared/api/channels'
import { submitStep } from '@/shared/api/tasks'
import { TASK_NAMESPACE } from '@/shared/constants/namespaces'
import { Button } from '@/shared/ui/Button/Button'
import { ProjectSelect } from '@/shared/ui/ProjectSelect/ProjectSelect'
import s from './Step1.module.scss'

interface Step1Props {
  channels: IChannel[]
  onCreate: () => void
  isTryedAgain: boolean
  proposalId?: string
  taskId: string
  stepNumber: number
}

export const Step1: FC<Step1Props> = (props) => {
  const { channels, onCreate, taskId } = props

  const [selectedChannel, setSelectedChannel] = useState<IChannel | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const { t } = useTranslation(TASK_NAMESPACE)

  const { user } = useUserContext()
  const queryClient = useQueryClient()

  const { openModal } = useModalQueue()

  const { mutate: submitStepMutate, isPending: isSubmittingStep } = useMutation(
    {
      mutationKey: ['submitStep'],
      mutationFn: ({ stepNumber, data }: { stepNumber: number; data: any }) => {
        console.log('Step1: Submitting step', { taskId, stepNumber, data })
        if (!taskId) {
          throw new Error('Task ID is required')
        }
        return submitStep(taskId, stepNumber, data)
      },
      onSuccess: async (response) => {
        console.log('Step1: Step submitted successfully', {
          response,
          stepsData: response?.steps_data,
          step1Status: response?.steps_data?.[0]?.status,
        })
        setErrorMessage(null)
        
        // Invalidate and refetch task data to get updated status
        queryClient.invalidateQueries({ queryKey: ['task', taskId] })
        
        // Call onCreate to trigger refetch
        onCreate()
        
        // Force refetch after a short delay to ensure data is updated
        setTimeout(() => {
          console.log('Step1: Force refetching task data')
          queryClient.refetchQueries({ queryKey: ['task', taskId] })
          onCreate()
        }, 500)
      },
      onError: (error: any) => {
        console.error('Step1: Error submitting step', error)
        const errorMsg = error?.response?.data?.message || error?.message || 'Failed to submit step'
        setErrorMessage(errorMsg)
      },
    }
  )

  const handleCreateNewChannel = () => {
    openModal(ADD_CHANNEL_MODAL)
  }

  const handleCreateProposal = useCallback(() => {
    console.log('Step1: ====== handleCreateProposal CALLED ======', {
      selectedChannel: selectedChannel?._id,
      selectedChannelFull: selectedChannel,
      hasUser: !!user,
      user: user,
      taskId,
      isSubmittingStep,
    })

    if (!selectedChannel) {
      console.warn('Step1: No channel selected')
      setErrorMessage('Пожалуйста, выберите канал')
      return
    }

    if (!user) {
      console.warn('Step1: No user')
      setErrorMessage('Пользователь не авторизован')
      return
    }

    if (!taskId) {
      console.warn('Step1: No taskId')
      setErrorMessage('ID задачи не найден')
      return
    }

    console.log('Step1: All checks passed, calling submitStepMutate', {
      stepNumber: 1,
      channelId: selectedChannel._id,
      channelUrl: selectedChannel.url,
    })

    try {
      submitStepMutate({
        stepNumber: 1,
        data: {
          channelId: selectedChannel._id,
          channelUrl: selectedChannel.url, // Include channel URL for admin panel
          channelName: selectedChannel.name, // Include channel name for admin panel
          channelPlatform: selectedChannel.platform, // Include platform for admin panel
        },
      })
      console.log('Step1: submitStepMutate called successfully')
    } catch (error) {
      console.error('Step1: Error calling submitStepMutate', error)
      setErrorMessage('Ошибка при отправке запроса')
    }
  }, [selectedChannel, user, taskId, submitStepMutate, isSubmittingStep])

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
            onClick={() => {
              console.log('Step1: Button clicked!', { selectedChannel, user, taskId })
              handleCreateProposal()
            }}
          >
            {t('step1.selectChannelButton')}
          </Button>
        </div>
      )}
      <AddChannelModal onAdd={onCreate} />
    </div>
  )
}
