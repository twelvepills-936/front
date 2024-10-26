import { FC, useState } from 'react'
import { REF_MODAL, RefModal } from '@/features/Modals/RefModal/RefModal'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import FaceBaseIcon from '@/shared/assets/icons/face-base-icon.svg'
import RefLinkIcon from '@/shared/assets/icons/ref_link_btn.svg'
import BackButton from '@/shared/ui/BackButton/BackButton'
import { Button } from '@/shared/ui/Button/Button'
import { Container } from '@/shared/ui/Container/Container'
import { SortType } from '@/shared/ui/SortType/SortType'
import { ReferralItem } from './components/ReferralItem/ReferralItem'
import s from './Referral.module.scss'

const types = ['Sort', 'type1', 'type2', 'type3']

const STATS_MOCK = [
  { count: '5 users', desc: 'Invited by you' },
  { count: '356 USDT', desc: 'Total earned' },
  { count: '248 USDT', desc: 'Ready to get' },
]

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
]

export const Referral: FC = () => {
  const [activeType, setActiveType] = useState(types[0])
  const { openModal } = useModalQueue()

  return (
    <div className={s.wrapper}>
      <BackButton />
      <div className={s.top_block}>
        <FaceBaseIcon />
        <h1>Referral program</h1>
      </div>
      <Container>
        <div className={s.stats_block}>
          {STATS_MOCK.map(({ count, desc }, idx) => (
            <div key={idx} className={s.stats_item}>
              <span className={s.count}>{count}</span>
              <span className={s.desc}>{desc}</span>
            </div>
          ))}
        </div>
        <Button className={s.collect_btn}>Collect 248 USDT</Button>
        <span className={s.min_value}>Minimum value – 200 USDT</span>
        <div className={s.referrals_block}>
          <div className={s.title_block}>
            <span className={s.title}>Referrals</span>
            <SortType
              activeOption={activeType}
              onChange={setActiveType}
              options={types}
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
        <Button className={s.link_btn} onClick={() => openModal(REF_MODAL)}>
          <RefLinkIcon />
          Referral link
        </Button>
      </Container>
      <RefModal />
    </div>
  )
}
