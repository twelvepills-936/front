import { FC } from 'react'
import { openLink } from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import s from './PromoBlock.module.scss'

const PROMO_LINK = 'https://basebot.webflow.io/'

export const PromoBlock: FC = () => {
  const { t } = useTranslation([HOME_NAMESPACE])

  const handleClick = () => {
    openLink(PROMO_LINK)
  }

  return (
    <div className={s.wrapper}>
      <h3 className={s.title}>
        <span>{t('promoBlock.title', { ns: HOME_NAMESPACE })}</span>
      </h3>
      <p className={s.description}>
        <span>{t('promoBlock.description', { ns: HOME_NAMESPACE })}</span>
      </p>
      <button className={s.button} onClick={handleClick}>
        {t('promoBlock.button', { ns: HOME_NAMESPACE })}
      </button>
    </div>
  )
}
