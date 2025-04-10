import { FC, Fragment, useMemo, useState } from 'react'
import {
  initData as initDataSignal,
  openPopup,
  useSignal,
  viewport,
} from '@telegram-apps/sdk-react'
import dayjs from 'dayjs'
import Lottie from 'lottie-react'
import { useTranslation } from 'react-i18next'
import { RefModal } from '@/features/Modals/RefModal/RefModal'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import animationData from '@/shared/assets/images/lottie/referralLottie.json'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { useClipboard } from '@/shared/hooks/useClipboard'
import BackButton from '@/shared/ui/BackButton/BackButton'
import { Button } from '@/shared/ui/Button/Button'
import { Container } from '@/shared/ui/Container/Container'
import { Select, Option } from '@/shared/ui/Select/Select'
import { useSortOptions } from './components/hooks/useSortOptions'
import { ReferralItem } from './components/ReferralItem/ReferralItem'
import s from './Referral.module.scss'

const referralRulesLink = 'https://www.face-base.ru/refferal-program'

const BASE_APP_LINK = import.meta.env.VITE_TG_APP_LINK + '?startapp='

export const Referral: FC = () => {
  const sortOptions = useSortOptions()

  const [currentSortOption, setCurrentSortOption] = useState(sortOptions[0])

  const { user } = useUserContext()

  const initData = useSignal(initDataSignal.user)

  const { t } = useTranslation([HOME_NAMESPACE])

  const { copyToClipboard } = useClipboard()

  const handleCopyClick = () => {
    if (!initData?.id) {
      return
    }

    const referralLink = BASE_APP_LINK + btoa(initData.id.toString())

    copyToClipboard(referralLink, () =>
      openPopup({
        title: 'Referral link copied!',
        message: 'Referral link was copied to your clipboard.',
      })
    )
  }

  const totalEarnedFromReferrals = useMemo(() => {
    if (!user) {
      return null
    }

    return user.referrals.reduce(
      (acc, curr) => (acc += curr.referral_stats.earnings),
      0
    )
  }, [user])

  const sortedReferrals = useMemo(() => {
    if (!user) {
      return []
    }

    return user.referrals.sort((a, b) => {
      if (currentSortOption.value === 'reward_desc') {
        return b.referral_stats.earnings - a.referral_stats.earnings
      }

      if (currentSortOption.value === 'date') {
        return dayjs(b.profile.createdAt).diff(dayjs(a.profile.createdAt))
      }

      return 0
    })
  }, [user, currentSortOption])

  return (
    <div
      className={`${s.wrapper} ${viewport.isFullscreen() ? s.full_screen : ''}`}
    >
      <BackButton />
      <div className={s.top_block}>
        <Lottie
          animationData={animationData}
          autoplay={true}
          loop={true}
          style={{ width: 80, height: 80 }}
        />
        <h1>{t('referral_program', { ns: HOME_NAMESPACE })}</h1>
        <span>{t('referral_description', { ns: HOME_NAMESPACE })}</span>
      </div>
      <Container>
        <div className={s.stats_block}>
          <div className={s.stats_item}>
            <span className={s.count}>
              {user?.referrals.length || 0}{' '}
              {t('bloggers', { ns: HOME_NAMESPACE })}
            </span>
            <span className={s.desc}>
              {t('invited', { ns: HOME_NAMESPACE })}
            </span>
          </div>
          <div className={s.stats_item}>
            <span className={s.count}>{totalEarnedFromReferrals || 0} ₽</span>
            <span className={s.desc}>
              {t('stats_total_earned', { ns: HOME_NAMESPACE })}
            </span>
          </div>
        </div>
        <Button className={s.copy_btn} onClick={handleCopyClick}>
          {t('copy_link', { ns: HOME_NAMESPACE })}
        </Button>
        <a
          className={s.rules_link}
          href={referralRulesLink}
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
                {t('referrals', { ns: HOME_NAMESPACE })}
              </span>
              <Select
                onChange={setCurrentSortOption}
                options={sortOptions}
                value={currentSortOption as Option}
              />
            </div>
          </div>
        </Container>
        <div className={s.ref_items_wrapper}>
          {sortedReferrals.map(({ profile, referral_stats }, idx) => {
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
                {idx !== sortedReferrals.length - 1 && (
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
