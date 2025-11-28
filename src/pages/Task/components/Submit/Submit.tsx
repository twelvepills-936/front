import { FC, useMemo, useState } from 'react'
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

    return getCurrentStep(task?.submission?.status)
  }, [task?.submission?.status])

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
          currentStep={currentStep}
          setCurrentStep={setStep}
          status={taskSubmission?.status || ''}
          steps={taskData?.steps || []}
        />
        <div className={s.content}>
          <Step1
            channels={channels || []}
            isTryedAgain={false}
            onCreate={() => {}}
            proposalId={undefined}
          />
        </div>
      </div>
    </div>
  )
}
