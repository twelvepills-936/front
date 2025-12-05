import { FC, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router-dom'
import { TASK_NAMESPACE } from '@/shared/constants/namespaces'
import { sendMetrikaGoal, MetrikaGoals } from '@/shared/utils/metrika'
import s from './ApprovedStep.module.scss'

export const ApprovedStep: FC = () => {
  const { t } = useTranslation(TASK_NAMESPACE)
  const { id: taskId } = useParams()

  useEffect(() => {
    sendMetrikaGoal(MetrikaGoals.TASK_COMPLETED, { taskId })
  }, [taskId])

  return (
    <div className={s.wrapper}>
      <div className={s.info_wrapper}>
        <h2 className={s.title}>{t('approvedStep.title')}</h2>
        <p className={s.description}>{t('approvedStep.description')}</p>
      </div>
      <span className={s.briefing}>
        {t('approvedStep.briefing')}
      </span>
    </div>
  )
}
