import { FC } from 'react'
import FaceBaseIcon from '@/shared/assets/icons/face-base-icon.svg'
import s from './ReferralItem.module.scss'

type ReferralItemProps = {
  username: string
  avatar?: string
  amount: number
  date: string
  // status: 'Received' | 'Failed' | 'Waiting'
  className?: string
  completed_tasks: number
}

export const ReferralItem: FC<ReferralItemProps> = (props) => {
  const { username, amount, date, completed_tasks, className, avatar } = props

  return (
    <div className={`${s.referralItem} ${className}`}>
      <div className={s.info_block}>
        <div className={s.avatar}>
          {avatar ? (
            <img
              alt="referral avatar"
              className={s.avatar_image}
              src={avatar}
            />
          ) : (
            <FaceBaseIcon />
          )}
        </div>

        <div className={s.info}>
          <span className={s.username}>{username}</span>
          <span className={s.date}>{date}</span>
        </div>
      </div>
      <div className={s.amountStatus}>
        <div className={amount > 0 ? s.received : s.waiting}>
          <span>
            {amount > 0 && '+'}
            {amount} USDT
          </span>
          <span>Completed tasks: {completed_tasks}</span>
        </div>
      </div>
    </div>
  )
}
