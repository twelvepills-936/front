import { FC } from 'react'
import { retrieveLaunchParams, popup } from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import EnergyIcon from '@/shared/assets/icons/energy.svg'
import NotSaved from '@/shared/assets/icons/not-saved.svg'
import Saved from '@/shared/assets/icons/saved.svg'
import Share from '@/shared/assets/icons/shared.svg'
import TestIcon from '@/shared/assets/images/test-project-icon.webp'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { AppRoutes } from '@/shared/constants/routes'
import { useClipboard } from '@/shared/hooks/useClipboard'
import { ICampaign } from '@/shared/models/campaign'
import s from './BrandCard.module.scss'

export const BrandCard: FC<ICampaign> = (props) => {
  const {
    description,
    title,
    reward,
    is_promoted,
    id,
    platforms,
    image,
    is_saved = false,
  } = props

  const navigate = useNavigate()

  const { t } = useTranslation(HOME_NAMESPACE)

  const { platform } = retrieveLaunchParams()

  const { copyToClipboard } = useClipboard()

  const handleShareClick = () => {
    const isMobile = platform === 'ios' || platform === 'android'

    const decodedShareCode = btoa(`brandId|${id}`)

    const referralLink =
      import.meta.env.VITE_TG_APP_LINK + `?startapp=${decodedShareCode}`

    if (isMobile && navigator?.share) {
      navigator.share({
        title: t('share.shareTitle'),
        url: referralLink,
      })

      return
    }

    copyToClipboard(referralLink, () =>
      popup.open({
        title: t('share.successTitle'),
        message: t('share.linkCopied'),
      })
    )
  }

  return (
    <div
      className={s.wrapper}
      onClick={() => navigate(AppRoutes.Brand.replace(':id', id.toString()))}
    >
      <div className={s.header}>
        <div className={s.left_block}>
          <span className={s.title}>{title}</span>
          <div className={s.description}>{description}</div>
        </div>
        <div className={s.icon}>
          <img
            alt="icon"
            height={48}
            onError={(e) => {
              e.currentTarget.src = TestIcon
            }}
            src={image || TestIcon}
            style={{ objectFit: 'contain' }}
            width={48}
          />
        </div>
      </div>

      <div className={s.info_block}>
        {is_promoted && (
          <div className={s.achievement}>
            <EnergyIcon /> {t('top_promoted')}
          </div>
        )}
        {platforms.map((platform) => (
          <div key={platform} className={s.info_item}>
            {platform}
          </div>
        ))}
      </div>
      <div className={s.footer_block}>
        <span className={s.price}>{reward} ₽</span>
        <div className={s.saved}>
          <div
            onClick={(e) => {
              e.stopPropagation()

              handleShareClick()
            }}
          >
            <Share />
          </div>
          <div
            onClick={(e) => {
              e.stopPropagation()

              alert('Save/Unsave brand - TODO')
            }}
          >
            {is_saved ? <Saved /> : <NotSaved />}
          </div>
        </div>
      </div>
    </div>
  )
}
