import { FC } from 'react'
import { openLink } from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import { SETTINGS_NAMESPACE } from '@/shared/constants/namespaces'
import s from './PromoBlock.module.scss'

const PROMO_LINK = 'https://facebase.ru/'

export const PromoBlock: FC = () => {
  const { t } = useTranslation([SETTINGS_NAMESPACE])

  const handleClick = () => {
    openLink(PROMO_LINK)
  }

  return (
    <div className={s.wrapper}>
      <h3 className={s.title}>
        <span>{t('promo.title')}</span>
      </h3>
      <p className={s.description}>
        <span>{t('promo.description')}</span>
      </p>
      <button className={s.button} onClick={handleClick}>
        {t('promo.button')}
      </button>
    </div>
  )
}
