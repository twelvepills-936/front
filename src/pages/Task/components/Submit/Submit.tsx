import { FC, useEffect, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import classNames from 'classnames'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { getChannels, IChannel } from '@/shared/api/channels'
import { getTask } from '@/shared/api/tasks'
import { TASK_NAMESPACE } from '@/shared/constants/namespaces'
import {
  ApprovedStep,
  RejectedStep,
  Step1,
  Step2,
  Step3,
  WaitingStep,
} from './components'
// import { rejected_statuses, waiting_statuses } from './constants'
import s from './Submit.module.scss'
import { StepTabs } from '../StepTabs/StepTabs'

export const SUBMIT_MODAL = 'SUBMIT_MODAL'

const useTranslatedSteps = () => {
  const { t } = useTranslation(TASK_NAMESPACE)
  return [t('steps.channel'), t('steps.integration'), t('steps.publication')]
}

interface SubmitProps {
  onClick?: () => void
  taskId: string
  taskReward: number
}

export const Submit: FC<SubmitProps> = (props) => {
  const { taskId } = props
  const { t } = useTranslation(TASK_NAMESPACE)

  const translatedSteps = useTranslatedSteps()

  const { data: channels } = useQuery({
    queryKey: ['channels'],
    queryFn: getChannels,
  })

  const { data: task, refetch: refetchTask } = useQuery({
    queryKey: ['task', taskId],
    queryFn: () => getTask(taskId),
  })

  const taskData = task?.task
  const taskSubmission = task?.submission

  const [step, setStep] = useState(1)

  const handlePreviousStep = () =>
    setStep((prevStep) => Math.max(prevStep - 1, 1))

  const currentStep = useMemo(() => {
    if (!task?.submission?.status) {
      return 1
    }

    // Use activeStep from submission
    return task?.submission?.activeStep || 1
  }, [task?.submission?.status, task?.submission?.activeStep])

  // Sync local step with currentStep from submission
  useEffect(() => {
    setStep(currentStep)
  }, [currentStep])

  return (
    <div
      className={classNames(
        s.modal,
        { [s.mini]: step === 5 },
        { [s.two_step]: step === 3 }
      )}
    >
      <div className={s.wrapper}>
        <StepTabs
          currentStep={step}
          setCurrentStep={setStep}
          status={taskSubmission?.status || ''}
          steps={taskData?.steps || []}
        />
        <div className={s.content}>
          {step === 1 && (
            <Step1
              channels={channels || []}
              isTryedAgain={false}
              onCreate={refetchTask}
              proposalId={taskSubmission?._id}
            />
          )}
          {step === 2 && (
            <Step2
              deadline={taskData?.deadline ? new Date(taskData.deadline) : undefined}
              onUpdateAttachments={refetchTask}
              proposalId={taskSubmission?._id || ''}
            />
          )}
          {step === 3 && (
            <Step3
              deadline={taskData?.deadline ? new Date(taskData.deadline) : undefined}
              erid={taskSubmission?.steps_data[1]?.data?.erid}
              onPublish={refetchTask}
              onPreviousStep={handlePreviousStep}
              projectReward={taskData?.reward || 0}
              proposalId={taskSubmission?._id || ''}
              status={taskSubmission?.status || ''}
            />
          )}
          {taskSubmission?.status === 'pending_review' && (
            <WaitingStep onCancel={refetchTask} proposalId={taskSubmission?._id} message={t('waitingStep.description')} />
          )}
          {taskSubmission?.status === 'rejected' && (
            <RejectedStep
              onTryAgain={() => {
                refetchTask()
                setStep(1)
              }}
              reason={taskSubmission?.steps_data[step - 1]?.rejection_reason}
            />
          )}
          {taskSubmission?.status === 'completed' && <ApprovedStep />}
        </div>
      </div>
    </div>
  )
}


