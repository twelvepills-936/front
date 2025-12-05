import { FC } from 'react'
import { openLink } from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import VerifiedIcon from '@/shared/assets/icons/verified.svg'
import { faceBaseVerificationLink } from '@/shared/constants'
import { COMMON_NAMESPACE } from '@/shared/constants/namespaces'
import { sendMetrikaGoal, MetrikaGoals } from '@/shared/utils/metrika'
import s from './NotVerifiedBlock.module.scss'

type NotVerifiedBlockProps = {
  className?: string
}

export const NotVerifiedBlock: FC<NotVerifiedBlockProps> = (props) => {
  const { className } = props

  const { t } = useTranslation(COMMON_NAMESPACE)

  const handleSubmitClick = () => {
    sendMetrikaGoal(MetrikaGoals.VERIFICATION_CLICK)
    openLink(faceBaseVerificationLink)
  }

  return (
    <div className={`${s.wrapper} ${className}`}>
      <div className={s.flex_wrapper}>
        <h3 className={s.title}>{t('verification.account.title')}</h3>
        <div className={s.verified_icon}>
          <VerifiedIcon />
        </div>
      </div>

      <p className={s.description}>{t('verification.account.message')}</p>
      <button className={s.button} onClick={handleSubmitClick}>
        {t('verification.account.submitButton')}
      </button>
    </div>
  )
}
