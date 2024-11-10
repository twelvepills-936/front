import { FC } from 'react'
import { Submit } from '@/pages/Project/components/Submit/Submit'
import EnergyIcon from '@/shared/assets/icons/energy.svg'
import NotSaved from '@/shared/assets/icons/not-saved.svg'
import Saved from '@/shared/assets/icons/saved.svg'
import Share from '@/shared/assets/icons/shared.svg'
import TestIcon from '@/shared/assets/images/test-project-icon.png'
import BackButton from '@/shared/ui/BackButton/BackButton'
import { Container } from '@/shared/ui/Container/Container'
import s from './Project.module.scss'
import Cancel from '../../shared/assets/icons/cancel.svg'
import Done from '../../shared/assets/icons/checkmark.svg'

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
            </div>
            <span className={s.title}>{name}</span>
          </div>
          <div className={s.description_block}>
            <span className={s.description}>{description}</span>
          </div>
        </Container>
        <div>
          <Submit />
        </div>
        <div className={s.info}>
          <div className={s.info_header}>BRIEFING</div>
          <div className={s.info_contents}>
            <div className={s.info_content}>
              <p className={s.info_content_label}>Text</p>
            </div>
          </div>
          <div className={s.info_header}>RULES</div>
          <div className={s.info_rules}>
            <div className={s.info_rule}>
              <Done />
              <p className={s.info_rule_text}>
                Post must include a screenshare
              </p>
            </div>
            <div className={s.info_rule}>
              <Done />
              <p className={s.info_rule_text}>
                All submissions will be checked for plagiarism and subject to
                the review of the Webflow affiliate team for approval
              </p>
            </div>

            <div className={s.info_rule}>
              <Cancel />
              <p className={s.info_rule_text}>Don’t delete for 10 days</p>
            </div>
            <div className={s.info_rule}>
              <Cancel />
              <p style={{ borderBottom: 'none' }} className={s.info_rule_text}>
                Don’t smoke
              </p>
            </div>
          </div>
          <div className={s.info_header}>REQUIREMENTS</div>
          <div className={s.info_contents}>
            <div className={s.info_content}>
              <p className={s.info_content_label}>Location</p>
              <p className={s.info_content_result}>Dubai</p>
            </div>
            <div className={s.info_content}>
              <p className={s.info_content_label}>Theme</p>
              <p className={s.info_content_result}>IT</p>
            </div>
            <div className={s.info_content}>
              <p className={s.info_content_label}>Platform</p>
              <p className={s.info_content_result}>Telegram</p>
            </div>
            <div className={s.info_content}>
              <p className={s.info_content_label}>Subscribers</p>
              <p className={s.info_content_result}>500</p>
            </div>
            <div className={s.info_content}>
              <p className={s.info_content_label}>Reward</p>
              <p className={s.info_content_result}>20 USD</p>
            </div>
            <div className={s.info_content}>
              <p className={s.info_content_label}>Deadline</p>
              <p className={s.info_content_result}>01.01.2025</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
