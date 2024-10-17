import { FC } from 'react'
import FaceBaseIcon from '@/shared/assets/icons/face-base-icon.svg'
import { Button } from '@/shared/ui/Button/Button'
import { Container } from '@/shared/ui/Container/Container'
import s from './Referral.module.scss'

const STATS_MOCK = [
  { count: '5 users', desc: 'Invited by you' },
  { count: '356 USDT', desc: 'Total earned' },
  { count: '248 USDT', desc: 'Ready to get' },
]

export const Referral: FC = () => {
  return (
    <div className={s.wrapper}>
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
            <span>switch btn</span>
          </div>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              paddingTop: '100px',
            }}
          >
            СПИСОК
          </span>
        </div>
        <Button className={s.btn}>Referral link</Button>
      </Container>
    </div>
  )
}
