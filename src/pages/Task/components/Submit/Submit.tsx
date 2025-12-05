import { FC, useEffect, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import classNames from 'classnames'
import { useTranslation } from 'react-i18next'
import { getChannels } from '@/shared/api/channels'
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

interface SubmitProps {
  onClick?: () => void
  taskId: string
  taskReward: number
}

export const Submit: FC<SubmitProps> = (props) => {
  const { taskId } = props
  const { t } = useTranslation(TASK_NAMESPACE)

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

    // Determine current step based on steps_data
    const stepsData = task?.submission?.steps_data || []
    const completedSteps = stepsData.filter(
      (s) => s.status === 'completed'
    ).length

    // If all steps are completed or in review, return last step
    if (
      task?.submission?.status === 'pending_review' ||
      task?.submission?.status === 'completed'
    ) {
      return stepsData.length || 1
    }

    // Next step to complete
    return completedSteps + 1
  }, [task?.submission?.status, task?.submission?.steps_data])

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
              deadline={
                taskData?.deadline ? new Date(taskData.deadline) : undefined
              }
              onUpdateAttachments={refetchTask}
              proposalId={taskSubmission?._id || ''}
            />
          )}
          {step === 3 && (
            <Step3
              deadline={
                taskData?.deadline ? new Date(taskData.deadline) : undefined
              }
              erid={taskSubmission?.steps_data[1]?.data?.erid}
              onPreviousStep={handlePreviousStep}
              onPublish={refetchTask}
              projectReward={taskData?.reward || 0}
              proposalId={taskSubmission?._id || ''}
              status={taskSubmission?.status || ''}
            />
          )}
          {taskSubmission?.status === 'pending_review' && (
            <WaitingStep
              message={t('waitingStep.description')}
              onCancel={refetchTask}
              stepNumber={step}
              taskId={taskId}
            />
          )}
          {taskSubmission?.status === 'rejected' && (
            <RejectedStep
              message={
                taskSubmission?.steps_data[step - 1]?.rejection_reason ||
                t('rejectedStep.noReason')
              }
              onTryAgain={() => {
                refetchTask()
                setStep(1)
              }}
            />
          )}
          {taskSubmission?.status === 'completed' && <ApprovedStep />}
        </div>
      </div>
    </div>
  )
}
