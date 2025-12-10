import { FC, useCallback, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { cancelStep, submitStep } from '@/shared/api/tasks'
import { TASK_NAMESPACE } from '@/shared/constants/namespaces'
import { useClipboard } from '@/shared/hooks/useClipboard'
import { Button } from '@/shared/ui/Button/Button'
import { sendMetrikaGoal, MetrikaGoals } from '@/shared/utils/metrika'
import s from './Step3.module.scss'

interface Step3Props {
  status: string
  projectReward: number
  onPreviousStep: () => void
  proposalId: string
  erid?: string
  deadline?: Date
  onPublish: () => void
  taskId: string
  stepNumber: number
}

export const Step3: FC<Step3Props> = (props) => {
  const { erid, deadline, onPublish, taskId, stepNumber, proposalId } = props

  const { t } = useTranslation(TASK_NAMESPACE)
  const queryClient = useQueryClient()
  const clipboard = useClipboard()

  const [postUrl, setPostUrl] = useState('')

  // Cancel step mutation
  const { mutate: cancelStepMutation, isPending: isCancellingStep } = useMutation({
    mutationKey: ['cancelStep', taskId, stepNumber],
    mutationFn: async () => {
      console.log('Step3: Cancelling step', { taskId, stepNumber })
      return await cancelStep(taskId, stepNumber)
    },
    onSuccess: async (response) => {
      console.log('Step3: Step cancelled successfully', { response })
      queryClient.invalidateQueries({ queryKey: ['task', taskId] })
      setTimeout(() => {
        queryClient.refetchQueries({ queryKey: ['task', taskId] })
      }, 200)
      onPublish()
    },
    onError: (error: any) => {
      console.error('Step3: Failed to cancel step', error)
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.error || 
                          error.message || 
                          'Неизвестная ошибка'
      alert(`Ошибка при отмене: ${errorMessage}`)
    },
  })

  const handleCancel = () => {
    if (!taskId || !stepNumber) {
      alert('Недостаточно данных для отмены')
      return
    }
    if (window.confirm('Вы уверены, что хотите отменить этот шаг?')) {
      cancelStepMutation()
    }
  }

  const { mutate: publish, isPending: isPublishing } = useMutation({
    mutationKey: ['submitStep', taskId, 3],
    mutationFn: (data: any) => {
      if (!taskId) {
        throw new Error('Task ID is required')
      }
      return submitStep(taskId, 3, data)
    },
    onSuccess: () => {
      console.log('Step 3 submitted successfully')
      sendMetrikaGoal(MetrikaGoals.TASK_SUBMIT_MODERATION, { taskId, postUrl })
      setPostUrl('')
      onPublish()
    },
    onError: (error: any) => {
      console.error('Failed to submit step 3:', error)
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.error || 
                          error.message
      alert(`Ошибка при отправке: ${errorMessage}`)
    },
  })

  const handleCopyClick = () => {
    if (!erid) {
      alert(t('step3.eridNotFound'))
      return
    }

    clipboard.copyToClipboard(erid, () => alert(t('step3.eridCopied')))
  }

  const handleSubmit = useCallback(() => {
    if (!postUrl) {
      alert('Пожалуйста, введите URL публикации')
      return
    }

    publish({
      postUrl
    })
  }, [publish, postUrl])

  return (
    <div className={s.step_content}>
      <div className={s.info_wrapper}>
        <h2 className={s.title}>{t('step3.title')}</h2>
        <p className={s.sub_title}>{t('step3.subtitle')}</p>
      </div>
      
      {erid && (
      <div className={s.erid_wrapper}>
        <div className={s.erid_block}>{erid}</div>
        <button className={s.erid_btn} onClick={handleCopyClick}>
          {t('step3.copy')}
        </button>
      </div>
      )}
      
      <div className={s.input_wrapper}>
        <label className={s.label}>URL публикации *</label>
        <input
          className={s.input}
          onChange={(e) => setPostUrl(e.target.value)}
          placeholder="https://t.me/channel/123"
          type="text"
          value={postUrl}
        />
      </div>
      
      <div className={s.btn_block}>
        <Button
          className={s.try_btn}
          isLoading={isPublishing}
          onClick={handleSubmit}
        >
          {t('step3.notify')}
        </Button>
        {deadline && (
          <span className={s.deadline_message}>
            {t('step3.deadline')} {dayjs(deadline).format('DD.MM.YY')}
          </span>
        )}
      </div>
      {proposalId && (
        <div style={{ marginTop: '10px' }}>
          <button
            disabled={isCancellingStep}
            onClick={handleCancel}
            type="button"
            style={{
              border: 'none',
              outline: 'none',
              background: '#ff4444',
              cursor: 'pointer',
              fontSize: '17px',
              fontWeight: 590,
              color: '#fff',
              borderRadius: '9px',
              padding: '5px 12px',
              width: 'max-content',
            }}
          >
            {isCancellingStep ? 'Отмена...' : 'Отменить шаг'}
          </button>
        </div>
      )}
    </div>
  )
}
