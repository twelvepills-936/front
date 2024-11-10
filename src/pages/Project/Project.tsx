import { FC } from 'react'
import { Submit } from '@/pages/Project/components/Submit/Submit'
import EnergyIcon from '@/shared/assets/icons/energy.svg'
import NotSaved from '@/shared/assets/icons/not-saved.svg'
import Saved from '@/shared/assets/icons/saved.svg'
import Share from '@/shared/assets/icons/shared.svg'
import TgMiniIcon from '@/shared/assets/icons/tg-mini.svg'
// import VerifiedIcon from '@/shared/assets/icons/verified.svg'
import TestIcon from '@/shared/assets/images/test-project-icon.png'
import BackButton from '@/shared/ui/BackButton/BackButton'
import { Container } from '@/shared/ui/Container/Container'
import s from './Project.module.scss'

type SubmitProjectProps = {
  isSaved?: boolean
  promoted?: boolean
  verified?: boolean
  icon?: string
  name?: string
  description?: string
  price?: number
}

export const Project: FC<SubmitProjectProps> = (props) => {
  const {
    isSaved = true,
    promoted = true,
    // verified = true,

    name = 'Webflow Challenge',
    description = 'Bonus reward challenge in which an affiliate has 30 days to create a post about using a cloneable to get started on their website building',
  } = props

  return (
    <div className={s.wrapper}>
      <BackButton />
      <div className={s.bg}>
        <Container>
          <div className={s.top}>
            <div className={s.saved}>{isSaved ? <Saved /> : <NotSaved />}</div>
            <div className={s.shared}>
              <Share />
            </div>
          </div>
          <div className={s.header}>
            <img alt="icon-project" className={s.icon} src={TestIcon} />
            <div className={s.achievements}>
              {promoted && (
                <div className={s.achievement}>
                  <EnergyIcon /> Promoted
                </div>
              )}
              {/* {verified && (
                <div className={s.achievement}>
                  <VerifiedIcon /> Verified
                </div>
              )} */}
            </div>
            <span className={s.title}>{name}</span>
          </div>
          <div className={s.description_block}>
            <span className={s.platform}>
              <TgMiniIcon /> Telegram
            </span>
            <span className={s.description}>{description}</span>
          </div>
        </Container>
        <div>
          <Submit />
        </div>
      </div>
    </div>
  )
}
