import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { TASK_NAMESPACE } from '@/shared/constants/namespaces'
import s from './ApprovedStep.module.scss'

export const ApprovedStep: FC = () => {
  const { t } = useTranslation(TASK_NAMESPACE)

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
