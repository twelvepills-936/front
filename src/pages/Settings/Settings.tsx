import { FC, useState } from 'react'
import BackButton from '@/shared/ui/BackButton/BackButton'
import { Container } from '@/shared/ui/Container/Container'
import ToggleSwitch from '@/shared/ui/ToggleSwith/ToggleSwith'
import s from './Settings.module.scss'

const tabLanguage = [
  {
    title: 'English',
    slug: 'english',
  },
  {
    title: 'Russian',
    slug: 'russian',
  },
]

export const Settings: FC = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<string>(
    tabLanguage[0].slug
  )
  const [proposals, setProposals] = useState(true)
  const [approves, setApproves] = useState(true)

  const handleLanguageChange = (slug: 'english' | 'russian') => {
    setSelectedLanguage(slug)
  }

  return (
    <div className={s.wrapper}>
      <BackButton />
      <Container>
        <div className={s.title_box}>
          <span className={s.title}>Settings</span>
        </div>
        <div className={s.language_block}>
          <span className={s.sub_title}>Language</span>
          <div className={s.language_selector}>
            <div
              className={`${s.language_option} ${selectedLanguage === 'english' ? s.active : ''}`}
              onClick={() => handleLanguageChange('english')}
            >
              English
              {selectedLanguage === 'english' && (
                <span className={s.checkmark}>✓</span>
              )}
            </div>
            <div className={s.line} />
            <div
              className={`${s.language_option} ${selectedLanguage === 'russian' ? s.active : ''}`}
              onClick={() => handleLanguageChange('russian')}
            >
              Russian
              {selectedLanguage === 'russian' && (
                <span className={s.checkmark}>✓</span>
              )}
            </div>
          </div>
        </div>
        <div className={s.notifications_block}>
          <span className={s.sub_title}>Notifications</span>
          <div className={s.notification_selector}>
            <div className={s.notification_option}>
              <span>New proposals</span>
              <ToggleSwitch
                onChange={() => setProposals(!proposals)}
                value={proposals}
              />
            </div>
            <div className={s.line} />
            <div className={s.notification_option}>
              <span>Proposal approves</span>
              <ToggleSwitch
                onChange={() => setApproves(!approves)}
                value={approves}
              />
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
