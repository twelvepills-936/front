import { FC, useCallback, useMemo, useState } from 'react'
import { REF_MODAL, RefModal } from '@/features/Modals/RefModal/RefModal'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import FaceBaseIcon from '@/shared/assets/icons/face-base-icon.svg'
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

  const { openModal, modalsQueue, closeModal } = useModalQueue()

  const isModalOpened = useMemo(() => {
    return modalsQueue.some(({ name }) => name === REF_MODAL)
  }, [modalsQueue])

  const handleMainButtonClick = useCallback(() => {
    if (isModalOpened) {
      closeModal(REF_MODAL)

      return
    }

    openModal(REF_MODAL)
  }, [closeModal, isModalOpened, openModal])

  return (
    <div className={s.wrapper}>
      <BackButton />
      <div className={s.top_block}>
        <FaceBaseIcon />
        <h1>Referral program</h1>
        <span>Invite friends to earn 5% for each task completion</span>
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
        <Button className={s.copy_btn} onClick={handleMainButtonClick}>
          Copy link
        </Button>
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
      </Container>
      <RefModal />
    </div>
  )
}
