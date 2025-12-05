import { FC, useCallback, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router-dom'
import { submitStep } from '@/shared/api/tasks'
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
}

export const Step3: FC<Step3Props> = (props) => {
  const { erid, deadline, onPublish } = props

  const { t } = useTranslation(TASK_NAMESPACE)
  const { id: taskId } = useParams()
  const clipboard = useClipboard()

  const [postUrl, setPostUrl] = useState('')

  const { mutate: publish, isPending: isPublishing } = useMutation({
    mutationKey: ['submitStep', taskId, 3],
    mutationFn: (data: any) => submitStep(taskId!, 3, data),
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
    </div>
  )
}
