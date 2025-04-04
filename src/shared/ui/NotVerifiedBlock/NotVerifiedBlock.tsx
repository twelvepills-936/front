import { FC } from 'react'
import { openTelegramLink } from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import VerifiedIcon from '@/shared/assets/icons/verified.svg'
import { faceBaseSupportLink } from '@/shared/constants'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import s from './NotVerifiedBlock.module.scss'

type NotVerifiedBlockProps = {
  className?: string
}

export const NotVerifiedBlock: FC<NotVerifiedBlockProps> = (props) => {
  const { className } = props

  const { t } = useTranslation([HOME_NAMESPACE])

  const handleSubmitClick = () => {
    openTelegramLink(faceBaseSupportLink)
  }

  return (
    <div className={`${s.wrapper} ${className}`}>
      <div className={s.flex_wrapper}>
        <h3 className={s.title}>
          {t('verifyAccount.title', { ns: HOME_NAMESPACE })}
        </h3>
        <div className={s.verified_icon}>
          <VerifiedIcon />
        </div>
      </div>

      <p className={s.description}>
        {t('verifyAccount.message', { ns: HOME_NAMESPACE })}
      </p>
      <button className={s.button} onClick={handleSubmitClick}>
        {t('verifyAccount.submitButton', { ns: HOME_NAMESPACE })}
      </button>
    </div>
  )
}
