import { FC } from 'react'
import classNames from 'classnames'
import { useTranslation } from 'react-i18next'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { ITransaction } from '@/shared/models/Transaction'
import s from './Transaction.module.scss'

type TransactionProps = {
  transactionData: ITransaction
}

export const Transaction: FC<TransactionProps> = (props) => {
  const { transactionData } = props

  const { t } = useTranslation([HOME_NAMESPACE])

  const { id, user_name, status, date, money } = transactionData

  return (
    <div key={id} className={s.transaction_item}>
      <div className={s.transaction_item_info}>
        <p className={s.transaction_item_info_name}>{user_name}</p>
        <p className={s.transaction_item_info_date}>{date}</p>
      </div>
      <div
        className={classNames(s.transaction_item_status, {
          [s.recieved]: status === t('status_received', { ns: HOME_NAMESPACE }),
          [s.failed]: status === t('status_failed', { ns: HOME_NAMESPACE }),
          [s.waiting]: status === t('status_waiting', { ns: HOME_NAMESPACE }),
        })}
      >
        <p className={s.transaction_item_status_money}>{money} USDT</p>
        <p className={s.transaction_item_status_info}>{status}</p>
      </div>
    </div>
  )
}
