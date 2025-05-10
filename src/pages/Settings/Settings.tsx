import { FC, useState } from 'react'
import { viewport, openLink } from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from '@/features/LanguagesSwitcher/LanguagesSwitcher'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import BtlLogo from '@/shared/assets/icons/btl_logo.svg'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import BackButton from '@/shared/ui/BackButton/BackButton'
import { Container } from '@/shared/ui/Container/Container'
import { NotVerifiedBlock } from '@/shared/ui/NotVerifiedBlock/NotVerifiedBlock'
import ToggleSwitch from '@/shared/ui/ToggleSwith/ToggleSwith'
import { PromoBlock } from './components'
import s from './Settings.module.scss'
const BTL_LINK = 'https://btl-point.com'

export const Settings: FC = () => {
  const [proposals, setProposals] = useState(true)

  const { user } = useUserContext()

  const { t } = useTranslation([HOME_NAMESPACE])

  const [approves, setApproves] = useState(true)

  const handleMadeWithClick = () => {
    openLink(BTL_LINK)
  }

  return (
    <div
      className={`${s.wrapper} ${viewport.isFullscreen() ? s.full_screen : ''}`}
    >
      <BackButton />
      <Container>
        <div className={s.title_box}>
          <span className={s.title}>
            {t('settings', { ns: HOME_NAMESPACE })}
          </span>
        </div>
        {!user?.verified && (
          <NotVerifiedBlock className={s.not_verified_block} />
        )}

        <div className={s.language_block}>
          <span className={s.sub_title}>
            {t('language', { ns: HOME_NAMESPACE })}
          </span>
          <div className={s.language_block}>
            <LanguageSwitcher />
          </div>
        </div>
        <div className={s.notifications_block}>
          <span className={s.sub_title}>
            {t('notifications', { ns: HOME_NAMESPACE })}
          </span>
          <div className={s.notification_selector}>
            <div className={s.notification_option}>
              <span>{t('proposals', { ns: HOME_NAMESPACE })}</span>
              <ToggleSwitch
                onChange={() => setProposals(!proposals)}
                value={proposals}
              />
            </div>
            <div className={s.line} />
            <div className={s.notification_option}>
              <span>{t('approves', { ns: HOME_NAMESPACE })}</span>
              <ToggleSwitch
                onChange={() => setApproves(!approves)}
                value={approves}
              />
            </div>
          </div>
        </div>
        <PromoBlock />
        <div className={s.made_with_wrapper} onClick={handleMadeWithClick}>
          <span className={s.made_with_text}>Made with</span>
          <BtlLogo />
        </div>
      </Container>
    </div>
  )
}
