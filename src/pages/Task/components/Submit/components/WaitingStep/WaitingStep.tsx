import { FC } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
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

  const { mutate: cancel, isPending: isCancellingProposalStep } = useMutation({
    mutationKey: ['cancelStep', taskId, stepNumber],
    mutationFn: async () => {
      console.log('Cancelling step:', { taskId, stepNumber })
      return await cancelStep(taskId, stepNumber)
    },
    onSuccess: () => {
      console.log('Step cancelled successfully')
      onCancel()
    },
    onError: (error: any) => {
      console.error('Failed to cancel step:', error)
      const status = error.response?.status
      if (status === 404 || status === 405) {
        alert('Функция отмены шага временно недоступна')
      } else {
        alert(`Ошибка при отмене: ${error.response?.data?.message || error.message}`)
      }
    },
  })

  const handleCancel = () => {
    if (!taskId || !stepNumber) {
      alert('Недостаточно данных для отмены')
      return
    }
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