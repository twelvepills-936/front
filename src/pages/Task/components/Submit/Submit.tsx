import { FC, useEffect, useMemo, useRef, useState } from 'react'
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

  // Enable polling when any step is pending moderation
  const { data: task, refetch: refetchTask } = useQuery({
    queryKey: ['task', taskId],
    queryFn: () => getTask(taskId),
    // Poll every 3 seconds when any step is pending moderation
    // Stop polling when all steps are completed or rejected
    refetchInterval: (query) => {
      const taskData = query.state.data
      const submission = taskData?.submission
      if (!submission) return false
      
      const stepsData = submission?.steps_data || []
      // Check if any step is pending moderation
      const hasPendingStep = stepsData.some(
        (s: any) => s.status === 'pending' || s.status === 'in_review'
      )
      
      // Also poll if submission is in pending_review status
      if (hasPendingStep || submission.status === 'pending_review') {
        return 3000
      }
      
      // Stop polling when all steps are completed, rejected, or submission is completed
      return false
    },
  })

  const taskData = task?.task
  const taskSubmission = task?.submission

  const [step, setStep] = useState(1)

  // Check if all steps are completed/approved
  const allStepsCompleted = useMemo(() => {
    if (!taskSubmission) return false
    const stepsData = taskSubmission?.steps_data || []
    const maxSteps = (taskData && taskData.steps) ? taskData.steps.length : (stepsData.length || 3)
    const completedSteps = stepsData.filter(
      (s: any) => s.status === 'completed'
    ).length
    return completedSteps >= maxSteps
  }, [taskSubmission, taskData])

  // Check if step 1 is pending moderation or rejected
  // Find step 1 by step_number (not by index, as steps might not be in order)
  const step1Data = taskSubmission?.steps_data?.find((s) => s.step_number === 1)
  const step1Status = step1Data?.status
  // Server returns 'in_review' for pending moderation, also check 'pending' for compatibility
  // After cancellation, status might be 'in_progress' or null, so we only show WaitingStep for pending/in_review
  const isStep1PendingModeration = step1Status === 'pending' || step1Status === 'in_review'
  const isStep1Rejected = step1Status === 'rejected'
  
  // Log step1 status for debugging
  if (step === 1) {
    console.log('Submit: Step 1 status check', {
      step1Status,
      isStep1PendingModeration,
      isStep1Rejected,
      step1Data,
      submissionStatus: taskSubmission?.status,
      shouldShowWaitingStep: isStep1PendingModeration && taskSubmission?.status !== 'in_progress',
      shouldShowStep1: !isStep1PendingModeration || taskSubmission?.status === 'in_progress',
    })
  }

  // Check status for step 2
  const step2Data = taskSubmission?.steps_data?.find((s) => s.step_number === 2)
  const step2Status = step2Data?.status
  const isStep2PendingModeration = step2Status === 'pending' || step2Status === 'in_review'
  const isStep2Rejected = step2Status === 'rejected'

  // Check status for step 3
  const step3Data = taskSubmission?.steps_data?.find((s) => s.step_number === 3)
  const step3Status = step3Data?.status
  const isStep3PendingModeration = step3Status === 'pending' || step3Status === 'in_review'
  const isStep3Rejected = step3Status === 'rejected'

  const handlePreviousStep = () =>
    setStep((prevStep) => Math.max(prevStep - 1, 1))

  const currentStep = useMemo(() => {
    if (!task?.submission?.status) {
      return 1
    }

    // Determine current step based on steps_data
    const stepsData = task?.submission?.steps_data || []
    // A step is considered completed if it's 'completed'
    const completedSteps = stepsData.filter(
      (s) => s.status === 'completed'
    ).length

    // Get max steps from taskData if available, otherwise from stepsData or default to 3
    const maxSteps = (taskData && taskData.steps) ? taskData.steps.length : (stepsData.length || 3)

    // If all steps are completed, show ApprovedStep (handled separately in render)
    // But for navigation, we want to show the next incomplete step
    if (completedSteps >= maxSteps) {
      return maxSteps
    }

    // If submission is pending_review but not all steps are completed, continue to next step
    if (task?.submission?.status === 'pending_review') {
      // Find the first incomplete step
      for (let i = 1; i <= maxSteps; i++) {
        const stepData = stepsData.find((s: any) => s.step_number === i)
        const isCompleted = stepData?.status === 'completed'
        if (!isCompleted) {
          return i
        }
      }
      return maxSteps
    }

    // Next step to complete
    return completedSteps + 1
  }, [task?.submission?.status, task?.submission?.steps_data, taskData])

  // Track previous step statuses to detect when a step becomes completed
  const prevStepsDataRef = useRef<any[]>([])
  
  // Sync local step with currentStep from submission
  // Also automatically advance to next step when current step is completed
  useEffect(() => {
    const stepsData = taskSubmission?.steps_data || []
    const maxSteps = (taskData && taskData.steps) ? taskData.steps.length : (stepsData.length || 3)
    
    // Check if any step that was pending/in_review is now completed
    const prevStepsData = prevStepsDataRef.current
    let stepCompleted = false
    let completedStepNumber = 0
    
    // Find step that just became completed
    for (let i = 1; i <= maxSteps; i++) {
      const prevStepData = prevStepsData.find((s: any) => s.step_number === i)
      const currentStepData = stepsData.find((s: any) => s.step_number === i)
      
      const wasPending = prevStepData?.status === 'pending' || prevStepData?.status === 'in_review'
      // A step is completed if it's 'completed'
      const isCompleted = currentStepData?.status === 'completed'
      
      if (wasPending && isCompleted) {
        stepCompleted = true
        completedStepNumber = i
        break
      }
    }
    
    // If a step was just completed, move to next step
    if (stepCompleted && completedStepNumber < maxSteps) {
      const nextStep = completedStepNumber + 1
      console.log('Submit: Step completed/approved, advancing to next step', {
        completedStep: completedStepNumber,
        currentStep,
        nextStep,
        currentStepValue: currentStep,
        stepStatus: stepsData.find((s: any) => s.step_number === completedStepNumber)?.status,
        stepsData: stepsData.map((s: any) => ({ step_number: s.step_number, status: s.status })),
      })
      // Always move to next step when current step is completed/approved
      setStep(nextStep)
    } else if (currentStep !== step) {
      // Otherwise, sync with calculated currentStep if it's different
      console.log('Submit: Syncing step with currentStep', {
        currentStep,
        step,
        stepsData: stepsData.map((s: any) => ({ step_number: s.step_number, status: s.status })),
      })
      setStep(currentStep)
    }
    
    // Update ref for next comparison
    prevStepsDataRef.current = stepsData
  }, [currentStep, taskSubmission?.steps_data, taskData, step])

  // Debug logging
  useEffect(() => {
    console.log('Submit: Task data updated', {
      taskId,
      hasSubmission: !!taskSubmission,
      submissionStatus: taskSubmission?.status,
      stepsData: taskSubmission?.steps_data,
      step1Data,
      step1Status,
      isStep1PendingModeration,
      isStep1Rejected,
      step2Data,
      step2Status,
      isStep2PendingModeration,
      step3Data,
      step3Status,
      isStep3PendingModeration,
      currentStep,
      step,
    })
  }, [taskSubmission, step1Data, step1Status, isStep1PendingModeration, isStep1Rejected, step2Data, step2Status, isStep2PendingModeration, step3Data, step3Status, isStep3PendingModeration, currentStep, step, taskId])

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
          status={taskSubmission?.status || ''}
          steps={taskData?.steps || []}
        />
        <div className={s.content}>
          {/* Show WaitingStep for step 1 if it's pending moderation */}
          {/* Also check submission status - if it's 'in_progress', don't show WaitingStep */}
          {step === 1 && isStep1PendingModeration && taskSubmission?.status !== 'in_progress' ? (
            <WaitingStep
              message={t('waitingStep.channelModeration') || 'На рассмотрении менеджера. Ожидайте'}
              onCancel={refetchTask}
              stepNumber={1}
              taskId={taskId}
            />
          ) : step === 1 && isStep1Rejected ? (
            <RejectedStep
              message={
                step1Data?.rejection_reason ||
                t('rejectedStep.noReason')
              }
              onTryAgain={() => {
                refetchTask()
                setStep(1)
              }}
            />
          ) : step === 1 ? (
            <Step1
              channels={channels || []}
              isTryedAgain={isStep1Rejected}
              onCreate={refetchTask}
              proposalId={taskSubmission?._id}
              taskId={taskId}
              stepNumber={1}
            />
          ) : null}
          {step === 2 && isStep2PendingModeration && taskSubmission?.status !== 'in_progress' ? (
            <WaitingStep
              message={t('waitingStep.description') || 'Ваша заявка находится на проверке'}
              onCancel={refetchTask}
              stepNumber={2}
              taskId={taskId}
            />
          ) : step === 2 && isStep2Rejected ? (
            <RejectedStep
              message={
                step2Data?.rejection_reason ||
                t('rejectedStep.noReason')
              }
              onTryAgain={() => {
                refetchTask()
                setStep(2)
              }}
            />
          ) : step === 2 ? (
            <Step2
              deadline={
                taskData?.deadline ? new Date(taskData.deadline) : undefined
              }
              onUpdateAttachments={refetchTask}
              proposalId={taskSubmission?._id || ''}
              taskId={taskId}
              stepNumber={2}
            />
          ) : null}
          {step === 3 && isStep3PendingModeration && taskSubmission?.status !== 'in_progress' ? (
            <WaitingStep
              message={t('waitingStep.description') || 'Ваша заявка находится на проверке'}
              onCancel={refetchTask}
              stepNumber={3}
              taskId={taskId}
            />
          ) : step === 3 && isStep3Rejected ? (
            <RejectedStep
              message={
                step3Data?.rejection_reason ||
                t('rejectedStep.noReason')
              }
              onTryAgain={() => {
                refetchTask()
                setStep(3)
              }}
            />
          ) : step === 3 ? (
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
              taskId={taskId}
              stepNumber={3}
            />
          ) : null}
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
          {taskSubmission?.status === 'completed' && allStepsCompleted && <ApprovedStep />}
        </div>
      </div>
    </div>
  )
}
