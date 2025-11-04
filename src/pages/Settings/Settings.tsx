import { FC, useState, useCallback } from 'react'
import { viewport, openLink } from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from '@/features/LanguagesSwitcher/LanguagesSwitcher'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { btlLinkPolicy } from '@/shared/constants'
import { SETTINGS_NAMESPACE } from '@/shared/constants/namespaces'
import { useBackButton } from '@/shared/hooks/useBackButton'
import { Container } from '@/shared/ui/Container/Container'
import { NotVerifiedBlock } from '@/shared/ui/NotVerifiedBlock/NotVerifiedBlock'
import ToggleSwitch from '@/shared/ui/ToggleSwith/ToggleSwith'
import { PromoBlock } from './components'
import s from './Settings.module.scss'

//TODO: уедет на бекенд
const defaultNotificationSettings = {
  brandsNotifications: true,
  tasksNotifications: true,
  statusUpdatesNotifications: true,
}

type SettingKey = keyof typeof defaultNotificationSettings

const SettingsLabelsDictionary: Record<SettingKey, string> = {
  brandsNotifications: 'Анонсы новых брендов',
  tasksNotifications: 'Анонсы новых заданий',
  statusUpdatesNotifications: 'Обновление статуса задания',
} as const

type NotificationSettings = Record<SettingKey, boolean>

export const Settings: FC = () => {
  useBackButton()
  const [notificationSettings, setNotificationSettings] =
    useState<NotificationSettings>(defaultNotificationSettings)

  const { user } = useUserContext()

  const { t } = useTranslation([SETTINGS_NAMESPACE])

  const toggleNotificationSetting = useCallback((key: SettingKey) => {
    setNotificationSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }, [])

  const notifiactionSettingsList = Object.entries(
    notificationSettings
  ) as Array<[SettingKey, boolean]>

  return (
    <div
      className={`${s.wrapper} ${viewport.isFullscreen() ? s.full_screen : ''}`}
    >
      <Container>
        <div className={s.title_box}>
          <span className={s.title}>{t('title')}</span>
        </div>
        {!user?.verified && (
          <NotVerifiedBlock className={s.not_verified_block} />
        )}

        <div className={s.language_block}>
          <span className={s.sub_title}>{t('language')}</span>
          <div className={s.language_block}>
            <LanguageSwitcher />
          </div>
        </div>
        <div className={s.notifications_block}>
          <span className={s.sub_title}>{t('notifications')}</span>
          <div className={s.notification_settings}>
            {notifiactionSettingsList.map(([settingKey, settingValue], idx) => {
              return (
                <>
                  <div className={s.notification_option}>
                    <span>{SettingsLabelsDictionary[settingKey]}</span>
                    <ToggleSwitch
                      onChange={() => toggleNotificationSetting(settingKey)}
                      value={settingValue}
                    />
                  </div>
                  {idx !== notifiactionSettingsList.length - 1 && (
                    <div className={s.divider} />
                  )}
                </>
              )
            })}
          </div>
        </div>

        <PromoBlock />
        <div
          className={s.confidential_link}
          onClick={() => openLink(btlLinkPolicy)}
        >
          {t('privacyPolicy')}
        </div>
      </Container>
    </div>
  )
}
