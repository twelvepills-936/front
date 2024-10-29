import { FC, useCallback } from 'react'
import FaceBaseIcon from '@/shared/assets/icons/face-base-icon.svg'
import s from './ReferralItem.module.scss'

type ReferralItemProps = {
  username: string
  img?: string
  amount: number
  date: string
  status: 'Received' | 'Failed' | 'Waiting'
  className?: string
}

export const ReferralItem: FC<ReferralItemProps> = (props) => {
  const { username, amount, date, status, className } = props

  const renderStatus = useCallback(() => {
    switch (status) {
      case 'Received':
        return (
          <div className={s.received}>
            <span>+{amount} USDT</span>
            <span>Waiting</span>
          </div>
        )
      case 'Failed':
        return (
          <div className={s.failed}>
            <span>{amount} USDT</span>
            <span>Failed</span>
          </div>
        )
      case 'Waiting':
        return (
          <div className={s.waiting}>
            <span>{amount} USDT</span>
            <span>Waiting</span>
          </div>
        )
      default:
        return null
    }
  }, [status, amount])

  return (
    <div className={`${s.referralItem} ${className}`}>
      <div className={s.info_block}>
        <div className={s.avatar}>
          <FaceBaseIcon />
        </div>

        <div className={s.info}>
          <span className={s.username}>{username}</span>
          <span className={s.date}>{date}</span>
        </div>
      </div>
      <div className={s.amountStatus}>{renderStatus()}</div>
    </div>
  )
}
