import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { TASK_NAMESPACE } from '@/shared/constants/namespaces'
import s from './RejectedStep.module.scss'

interface RejectedStepProps {
  message: string

  onTryAgain: () => void
}

export const RejectedStep: FC<RejectedStepProps> = (props) => {
  const { message, onTryAgain } = props
  const { t } = useTranslation(TASK_NAMESPACE)

  return (
    <div className={s.wrapper}>
      <div className={s.info_wrapper}>
        <h2 className={s.title}>{t('rejectedStep.title')}</h2>
        <p className={s.description}>{t('rejectedStep.reason')} {message}</p>
      </div>
      <button className={s.try_again_button} onClick={onTryAgain}>
        {t('rejectedStep.tryAgain')}
      </button>
    </div>
  )
}
