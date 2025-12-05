import { FC, Fragment, useMemo } from 'react'
import {
  initData as initDataSignal,
  openPopup,
  themeParams,
  useSignal,
} from '@telegram-apps/sdk-react'
import dayjs from 'dayjs'
import Lottie from 'lottie-react'
import { useTranslation } from 'react-i18next'
import { RefModal } from '@/features/Modals/RefModal/RefModal'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import animationData from '@/shared/assets/images/lottie/referralLottie.json'
import { faceBaseLink } from '@/shared/constants'
import { HOME_NAMESPACE, COMMON_NAMESPACE } from '@/shared/constants/namespaces'
import { useBackButton } from '@/shared/hooks/useBackButton'
import { useClipboard } from '@/shared/hooks/useClipboard'
import { Button } from '@/shared/ui/Button/Button'
import { Container } from '@/shared/ui/Container/Container'
import { sendMetrikaGoal, MetrikaGoals } from '@/shared/utils/metrika'
import { recolorLottie } from '@/shared/utils/recolorLottie'
import { ReferralItem } from './components/ReferralItem/ReferralItem'
import s from './Referral.module.scss'

const BASE_APP_LINK = import.meta.env.VITE_TG_APP_LINK + '?startapp='

export const Referral: FC = () => {
  useBackButton()
  const { user } = useUserContext()

  const initData = useSignal(initDataSignal.user)

  const { t } = useTranslation([HOME_NAMESPACE, COMMON_NAMESPACE])

  const { copyToClipboard } = useClipboard()

  const textColor = useSignal(themeParams.textColor)

  const handleCopyClick = () => {
    if (!initData?.id) {
      return
    }

    const referralLink = BASE_APP_LINK + btoa(initData.id.toString())

    sendMetrikaGoal(MetrikaGoals.REFERRAL_COPY)

    copyToClipboard(referralLink, () =>
      openPopup({
        title: 'Referral link copied!',
        message: 'Referral link was copied to your clipboard.',
      })
    )
  }

  const coloredAnimation = useMemo(() => {
    if (!textColor) return animationData

    return recolorLottie(animationData, textColor)
  }, [textColor])

  return (
    <div className={s.wrapper}>
      <div className={s.top_block}>
        <Lottie
          animationData={coloredAnimation}
          autoplay={true}
          loop={true}
          style={{ width: 80, height: 80 }}
        />
        <h1>{t('referral.program', { ns: COMMON_NAMESPACE })}</h1>
        <span>{t('referral.description', { ns: COMMON_NAMESPACE })}</span>
      </div>
      <Container>
        <Button className={s.copy_btn} onClick={handleCopyClick}>
          {t('referral.copyLink', { ns: COMMON_NAMESPACE })}
        </Button>
        <a
          className={s.rules_link}
          href={faceBaseLink}
          rel="noreferrer"
          target="_blank"
        >
          Правила проведения акции
        </a>
      </Container>
      <div className={s.referrals_block}>
        <Container>
          <div className={s.flex_wrapper}>
            <div className={s.title_block}>
              <span className={s.title}>
                {t('referral.referrals', { ns: COMMON_NAMESPACE })}
              </span>
            </div>
          </div>
        </Container>
        <div className={s.ref_items_wrapper}>
          {user?.referrals.map(({ profile, referral_stats }, idx) => {
            const { telegram_id, avatar, name, createdAt } = profile

            return (
              <Fragment key={telegram_id}>
                <ReferralItem
                  amount={referral_stats.earnings}
                  avatar={avatar}
                  completed_tasks={referral_stats.completed_tasks_count}
                  date={dayjs(createdAt).format('DD.MM.YYYY')}
                  username={name}
                />
                {idx !== user?.referrals.length - 1 && (
                  <div className={s.line} />
                )}
              </Fragment>
            )
          })}
        </div>
      </div>
      <RefModal />
    </div>
  )
}
