import { FC, useMemo } from 'react'
import {
  initData as initDataSignal,
  openPopup,
  useSignal,
} from '@telegram-apps/sdk-react'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { RefModal } from '@/features/Modals/RefModal/RefModal'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import FaceBaseIcon from '@/shared/assets/icons/face-base-icon.svg'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { useClipboard } from '@/shared/hooks/useClipboard'
import BackButton from '@/shared/ui/BackButton/BackButton'
import { Button } from '@/shared/ui/Button/Button'
import { Container } from '@/shared/ui/Container/Container'
// import { SortType } from '@/shared/ui/SortType/SortType'
import { ReferralItem } from './components/ReferralItem/ReferralItem'
import s from './Referral.module.scss'

// const types = ['Sort', 'type1', 'type2', 'type3']

// const options = types.map((type) => ({
//   label: type,
//   value: type,
// }))

const BASE_APP_LINK = import.meta.env.VITE_TG_APP_LINK + '?startapp='

export const Referral: FC = () => {
  // const [activeType, setActiveType] = useState(types[0])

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

  return (
    <div className={s.wrapper}>
      <BackButton />
      <div className={s.top_block}>
        <FaceBaseIcon />
        <h1>{t('referral_program', { ns: HOME_NAMESPACE })}</h1>
        <span>{t('referral_description', { ns: HOME_NAMESPACE })}</span>
      </div>
      <Container>
        <div className={s.stats_block}>
          <div className={s.stats_item}>
            <span className={s.count}>
              {user?.referrals.length || 0} {t('users', { ns: HOME_NAMESPACE })}
            </span>
            <span className={s.desc}>
              {t('stats_invited_by_you', { ns: HOME_NAMESPACE })}
            </span>
          </div>
          <div className={s.stats_item}>
            <span className={s.count}>{totalEarnedFromReferrals} RUB</span>
            <span className={s.desc}>
              {t('stats_total_earned', { ns: HOME_NAMESPACE })}
            </span>
          </div>
          <div className={s.stats_item}>
            <span className={s.count}>{totalEarnedFromReferrals} RUB</span>
            <span className={s.desc}>
              {t('stats_ready_to_get', { ns: HOME_NAMESPACE })}
            </span>
          </div>
        </div>
        <Button className={s.copy_btn} onClick={handleCopyClick}>
          {t('copy_link', { ns: HOME_NAMESPACE })}
        </Button>
        <div className={s.referrals_block}>
          <div className={s.title_block}>
            <span className={s.title}>
              {' '}
              {t('referrals', { ns: HOME_NAMESPACE })}
            </span>
            {/* <SortType
              activeOption={activeType}
              onChange={setActiveType}
              options={options}
            /> */}
          </div>
          <div className={s.ref_items_wrapper}>
            {user?.referrals.map(({ profile, referral_stats }) => {
              const { telegram_id, avatar, name, createdAt } = profile

              return (
                <ReferralItem
                  key={telegram_id}
                  amount={referral_stats.earnings}
                  avatar={avatar}
                  completed_tasks={referral_stats.completed_tasks_count}
                  date={dayjs(createdAt).format('DD/MM/YYYY')}
                  username={name}
                />
              )
            })}
          </div>
        </div>
      </Container>
      <RefModal />
    </div>
  )
}
