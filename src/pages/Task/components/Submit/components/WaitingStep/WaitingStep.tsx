import { FC } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router-dom'
import { cancelStep } from '@/shared/api/tasks/queries'
import { TASK_NAMESPACE } from '@/shared/constants/namespaces'
import s from './WaitingStep.module.scss'

type WaitingStepProps = {
  onCancel: () => void
  taskId: string
  stepNumber: number
  message?: string
}

export const WaitingStep: FC<WaitingStepProps> = (props) => {
  const { onCancel, taskId, stepNumber, message } = props
  const { t } = useTranslation(TASK_NAMESPACE)
  const queryClient = useQueryClient()
  const { id: taskIdFromParams } = useParams()

  const { mutate: cancel, isPending: isCancellingProposalStep } = useMutation({
    mutationKey: ['cancelStep', taskId, stepNumber],
    mutationFn: async () => {
      console.log('WaitingStep: mutationFn called, cancelling step:', { taskId, stepNumber })
      try {
        const result = await cancelStep(taskId, stepNumber)
        console.log('WaitingStep: cancelStep returned:', result)
        return result
      } catch (error) {
        console.error('WaitingStep: cancelStep threw error:', error)
        throw error
      }
    },
    onSuccess: async (response) => {
      // Capture stepNumber in a const to ensure it's available in all closures
      const currentStepNumber = stepNumber
      
      // Log detailed step data
      const allSteps = response?.steps_data || []
      const cancelledStepData = allSteps.find((s: any) => s.step_number === currentStepNumber)
      
      console.log('Step cancelled successfully', { 
        response,
        submissionStatus: response?.status,
        allSteps,
        allStepsCount: allSteps.length,
        cancelledStepNumber: currentStepNumber,
        cancelledStepData,
        cancelledStepStatus: cancelledStepData?.status,
        allStepsDetails: allSteps.map((s: any) => ({
          step_number: s.step_number,
          status: s.status,
        })),
      })
      
      // Update cache with the response data immediately
      const finalTaskId = taskId || taskIdFromParams
      if (finalTaskId && response) {
        console.log('WaitingStep: Updating cache with response', { response, finalTaskId })
        
        // Update the cache with the new data from API response
        // The response is the submission object, so we need to wrap it in the same structure as getTask returns
        queryClient.setQueryData(['task', finalTaskId], (oldData: any) => {
          if (!oldData) {
            console.warn('WaitingStep: No oldData in cache, cannot update')
            return oldData
          }
          
          const updatedData = {
            ...oldData,
            submission: response,
          }
          
          // Find step data for the cancelled step
          const oldSteps = oldData.submission?.steps_data || []
          const newSteps = response?.steps_data || []
          const oldStepData = oldSteps.find((s: any) => s.step_number === currentStepNumber)
          const newStepData = newSteps.find((s: any) => s.step_number === currentStepNumber)
          
          // Check if step was removed or status changed
          const stepWasRemoved = !!oldStepData && !newStepData
          const stepStatusChanged = oldStepData?.status !== newStepData?.status
          const submissionStatusChanged = oldData.submission?.status !== response?.status
          
          console.log('WaitingStep: Cache updated', {
            oldSubmissionStatus: oldData.submission?.status,
            newSubmissionStatus: response?.status,
            submissionStatusChanged,
            oldStepsCount: oldSteps.length,
            newStepsCount: newSteps.length,
            oldSteps: oldSteps.map((s: any) => ({ step_number: s.step_number, status: s.status })),
            newSteps: newSteps.map((s: any) => ({ step_number: s.step_number, status: s.status })),
            oldStepData,
            newStepData,
            oldStepStatus: oldStepData?.status,
            newStepStatus: newStepData?.status,
            stepWasRemoved,
            stepStatusChanged,
            // Check if we should show Step1 instead of WaitingStep
            shouldShowStep1: response?.status === 'in_progress' || !newStepData || (newStepData && newStepData.status !== 'pending' && newStepData.status !== 'in_review'),
          })
          
          return updatedData
        })
        
        // Also invalidate to ensure we get fresh data
        queryClient.invalidateQueries({ queryKey: ['task', finalTaskId] })
        
        // Force immediate refetch to trigger component re-render with new data
        console.log('WaitingStep: Force refetching task data immediately after cache update')
        await queryClient.refetchQueries({ 
          queryKey: ['task', finalTaskId],
          type: 'active' // Only refetch active queries
        })
      }
      
      // Call onCancel callback to trigger parent component refetch
      // This should trigger refetchTask in the parent component
      console.log('WaitingStep: Calling onCancel callback (refetchTask)')
      onCancel()
      
      // Also call refetch after a short delay to ensure data is fully updated
      if (finalTaskId) {
        setTimeout(() => {
          console.log('WaitingStep: Force refetching task data again after delay')
          queryClient.refetchQueries({ queryKey: ['task', finalTaskId] })
        }, 200)
      }
    },
    onError: (error: any) => {
      console.error('Failed to cancel step:', {
        error,
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
        code: error.code,
      })
      const status = error.response?.status
      if (status === 404 || status === 405) {
        alert('Функция отмены шага временно недоступна')
      } else if (error.code === 'ERR_NETWORK') {
        alert('Ошибка сети. Проверьте подключение к интернету.')
      } else {
        const errorMessage = error.response?.data?.message || 
                            error.response?.data?.error || 
                            error.message || 
                            'Неизвестная ошибка'
        alert(`Ошибка при отмене: ${errorMessage}`)
      }
    },
  })

  const handleCancel = (e?: React.MouseEvent) => {
    e?.preventDefault()
    e?.stopPropagation()
    
    console.log('WaitingStep: Cancel button clicked', {
      taskId,
      stepNumber,
      hasTaskId: !!taskId,
      hasStepNumber: !!stepNumber,
    })
    
    if (!taskId || !stepNumber) {
      console.error('WaitingStep: Missing required data', {
        taskId,
        stepNumber,
      })
      alert('Недостаточно данных для отмены')
      return
    }
    
    console.log('WaitingStep: Calling cancel mutation')
    cancel()
  }

  return (
    <div className={s.wrapper}>
      <div className={s.info_wrapper}>
        <span className={s.title}>{t('waitingStep.title') || 'Проверка...'}</span>
        <span className={s.description}>
          {message || t('waitingStep.description') || 'Ваша заявка находится на проверке'}
        </span>
      </div>
      <button
        className={s.cancel_button}
        disabled={isCancellingProposalStep}
        onClick={handleCancel}
        type="button"
      >
        {isCancellingProposalStep
          ? t('waitingStep.cancelling') || 'Отмена...'
          : t('waitingStep.cancel') || 'Отменить'}
      </button>
    </div>
  )
}