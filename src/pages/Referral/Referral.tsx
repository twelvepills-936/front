import { FC, useState } from 'react'
import { initData, openPopup } from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import { RefModal } from '@/features/Modals/RefModal/RefModal'
import FaceBaseIcon from '@/shared/assets/icons/face-base-icon.svg'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { useClipboard } from '@/shared/hooks/useClipboard'
import BackButton from '@/shared/ui/BackButton/BackButton'
import { Button } from '@/shared/ui/Button/Button'
import { Container } from '@/shared/ui/Container/Container'
import { SortType } from '@/shared/ui/SortType/SortType'
import { ReferralItem } from './components/ReferralItem/ReferralItem'
import s from './Referral.module.scss'

const types = ['Sort', 'type1', 'type2', 'type3']

const options = types.map((type) => ({
  label: type,
  value: type,
}))

const BASE_APP_LINK = import.meta.env.VITE_TG_APP_LINK + '?startapp='

const STATS_MOCK = () => {
  const { t } = useTranslation(HOME_NAMESPACE)
  return [
    {
      count: t('users', { ns: HOME_NAMESPACE }),
      desc: t('stats_invited_by_you', { ns: HOME_NAMESPACE }),
    },
    {
      count: '356 USDT',
      desc: t('stats_total_earned', { ns: HOME_NAMESPACE }),
    },
    {
      count: '248 USDT',
      desc: t('stats_ready_to_get', { ns: HOME_NAMESPACE }),
    },
  ]
}

const REFERRALS_MOCK: Array<{
  img: string
  name: string
  amount: number
  date: string
  status: 'Received' | 'Failed' | 'Waiting'
}> = [
  {
    img: '/src/shared/assets/images/test-avatar.png',
    name: '@amal_agishev',
    amount: 124,
    date: '01.10.2024',
    status: 'Received',
  },
  {
    img: '/src/shared/assets/images/test-avatar.png',
    name: '@amal_agishev',
    amount: 124,
    date: '01.10.2024',
    status: 'Failed',
  },
  {
    img: '/src/shared/assets/images/test-avatar.png',
    name: '@amal_agishev',
    amount: 124,
    date: '01.10.2024',
    status: 'Waiting',
  },
  {
    img: '/src/shared/assets/images/test-avatar.png',
    name: '@amal_agishev',
    amount: 124,
    date: '01.10.2024',
    status: 'Received',
  },
]

export const Referral: FC = () => {
  const [activeType, setActiveType] = useState(types[0])

  const { t } = useTranslation([HOME_NAMESPACE])

  const clipboard = useClipboard()

  const encodedReferralString = btoa(String(initData.queryId))

  const referralLink = BASE_APP_LINK + encodedReferralString

  const handleCopyClick = () => {
    if (!referralLink) {
      return
    }

    clipboard(referralLink, () =>
      openPopup({
        title: 'Referral link copied!',
        message: 'Referral link was copied to your clipboard.',
      })
    )
  }

  const statsData = STATS_MOCK()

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
          {statsData.map(({ count, desc }, idx) => (
            <div key={idx} className={s.stats_item}>
              <span className={s.count}>5 {count}</span>
              <span className={s.desc}>{desc}</span>
            </div>
          ))}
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
            <SortType
              activeOption={activeType}
              onChange={setActiveType}
              options={options}
            />
          </div>
          <div className={s.ref_items_wrapper}>
            {REFERRALS_MOCK.map(({ name, amount, date, status, img }, key) => (
              <ReferralItem
                key={key}
                amount={amount}
                date={date}
                img={img}
                status={status}
                username={name}
              />
            ))}
          </div>
        </div>
      </Container>
      <RefModal />
    </div>
  )
}
