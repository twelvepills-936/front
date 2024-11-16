import { FC, useState } from 'react'
import { popup, useLaunchParams } from '@telegram-apps/sdk-react'
import { t } from 'i18next'
import { useNavigate } from 'react-router-dom'
import CalendarIcon from '@/shared/assets/icons/calendar.svg'
import EnergyIcon from '@/shared/assets/icons/energy.svg'
import NotSaved from '@/shared/assets/icons/not-saved.svg'
import Saved from '@/shared/assets/icons/saved.svg'
import Share from '@/shared/assets/icons/shared.svg'
// import TgMiniIcon from '@/shared/assets/icons/tg-mini.svg'
import UsersIcon from '@/shared/assets/icons/users.svg'
import VerifiedIcon from '@/shared/assets/icons/verified.svg'
import { AppRoutes } from '@/shared/constants/routes'
import { useClipboard } from '@/shared/hooks/useClipboard'
import s from './ProjectCard.module.scss'

type ProjectCardProps = {
  isSaved?: boolean
  promoted?: boolean
  verified?: boolean
  icon?: string
  name?: string
  description?: string
  price?: number
  date?: string
  views?: number
}

export const ProjectCard: FC<ProjectCardProps> = (props) => {
  const {
    isSaved,
    promoted,
    verified,
    icon,
    name,
    description,
    price,
    date,
    views,
  } = props

  const [saveed, setSaved] = useState(true)

  const navigate = useNavigate()
  const launchParams = useLaunchParams()
  const clipboard = useClipboard()

  const handleSave = () => {
    setSaved((prev) => !prev)
  }

  const handleCopyReferralLinkClick = () => {
    const referralLink = 'referralLink'

    const isMobile =
      launchParams?.platform === 'ios' || launchParams?.platform === 'android'

    if (isMobile && navigator?.share) {
      navigator.share({
        title: 'FaceBase Referral!',
        text: t('referralLink', { ns: referralLink }),
        url: referralLink,
      })

      return
    }

    clipboard(referralLink, () =>
      popup.open({
        title: 'Referral link copied!',
        message: t('successCopy', { ns: referralLink }),
      })
    )
  }

  return (
    <div className={s.wrapper}>
      <div
        className={s.header}
        onClick={() => navigate(AppRoutes.SubmitProject)}
      >
        <div className={s.left_block}>
          <div className={s.achievements}>
            {verified && (
              <div className={s.achievement}>
                <VerifiedIcon /> Verified
              </div>
            )}
          </div>
          <span className={s.title}>{name}</span>
        </div>
        <div className={s.icon}>
          <img alt="icon" height={48} src={icon} width={48} />
        </div>
      </div>
      <div
        className={s.description}
        onClick={() => navigate(AppRoutes.SubmitProject)}
      >
        {description}
      </div>
      <div className={s.line} />
      <div className={s.info_block}>
        {promoted && (
          <div className={s.achievement}>
            <EnergyIcon /> Promoted
          </div>
        )}
        <div className={s.info_item}>
          <span>
            <UsersIcon /> {views}
          </span>
        </div>
        <div className={s.info_item}>
          <CalendarIcon /> {date}
        </div>
        {/* <div className={s.info_item}>
          <TgMiniIcon /> Telegram
        </div> */}
      </div>
      <div className={s.footer_block}>
        <span className={s.price}>{price} USDT</span>
        <div className={s.saved}>
          <div onClick={handleSave}>
            {isSaved === saveed ? <Saved /> : <NotSaved />}
          </div>
          <div onClick={handleCopyReferralLinkClick}>
            <Share />
          </div>
        </div>
      </div>
    </div>
  )
}
