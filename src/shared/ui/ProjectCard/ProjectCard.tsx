import { FC } from 'react'
import { popup, useLaunchParams } from '@telegram-apps/sdk-react'
import { t } from 'i18next'
import { useNavigate } from 'react-router-dom'
import { IProject } from '@/shared/api/types'
import CalendarIcon from '@/shared/assets/icons/calendar.svg'
import EnergyIcon from '@/shared/assets/icons/energy.svg'
// import NotSaved from '@/shared/assets/icons/not-saved.svg'
// import Saved from '@/shared/assets/icons/saved.svg'
import Share from '@/shared/assets/icons/shared.svg'
// import TgMiniIcon from '@/shared/assets/icons/tg-mini.svg'
import UsersIcon from '@/shared/assets/icons/users.svg'
// import VerifiedIcon from '@/shared/assets/icons/verified.svg'
import TestIcon from '@/shared/assets/images/test-project-icon.webp'
import { AppRoutes } from '@/shared/constants/routes'
import { useClipboard } from '@/shared/hooks/useClipboard'
import s from './ProjectCard.module.scss'

const IS_PROMOTED = true
// const IS_VERIFIED = true
// const IS_SAVED = true

export const ProjectCard: FC<IProject> = (props) => {
  const { description, title, reward, _id, image } = props

  // const [saveed, setSaved] = useState(true)

  const navigate = useNavigate()
  const launchParams = useLaunchParams()
  const { copyToClipboard } = useClipboard()

  // const handleSave = () => {
  //   setSaved((prev) => !prev)
  // }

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

    copyToClipboard(referralLink, () =>
      popup.open({
        title: 'Referral link copied!',
        message: t('successCopy', { ns: referralLink }),
      })
    )
  }

  return (
    <div
      className={s.wrapper}
      onClick={() => navigate(AppRoutes.Project.replace(':id', _id))}
    >
      <div className={s.header}>
        <div className={s.left_block}>
          {/* <div className={s.achievements}>
            {IS_VERIFIED && (
              <div className={s.achievement}>
                <VerifiedIcon /> Verified
              </div>
            )}
          </div> */}
          <span className={s.title}>{title}</span>
        </div>
        <div className={s.icon}>
          <img
            alt="icon"
            height={48}
            src={image ? image : TestIcon}
            width={48}
          />
        </div>
      </div>
      <div className={s.description}>{description}</div>
      <div className={s.line} />
      <div className={s.info_block}>
        {IS_PROMOTED && (
          <div className={s.achievement}>
            <EnergyIcon /> Promoted
          </div>
        )}
        <div className={s.info_item}>
          <span>
            <UsersIcon /> {123}
          </span>
        </div>
        <div className={s.info_item}>
          <CalendarIcon /> 12.12.2024
        </div>
        {/* <div className={s.info_item}>
          <TgMiniIcon /> Telegram
        </div> */}
      </div>
      <div className={s.footer_block}>
        <span className={s.price}>{reward} ₽</span>
        <div className={s.saved}>
          {/* <div onClick={handleSave}>
            {IS_SAVED === saveed ? <Saved /> : <NotSaved />}
          </div> */}
          <div onClick={handleCopyReferralLinkClick}>
            <Share />
          </div>
        </div>
      </div>
    </div>
  )
}
