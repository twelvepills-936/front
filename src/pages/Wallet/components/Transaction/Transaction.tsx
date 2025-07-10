import { FC } from 'react'
import classNames from 'classnames'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { ITransaction } from '@/shared/api/types'
import InfoIcon from '@/shared/assets/icons/info.svg'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { capitalize } from '@/shared/utils/capitalize'
import s from './Transaction.module.scss'

export const Transaction: FC<ITransaction> = (props) => {
  const { type, status, date, amount, description } = props

  const { t } = useTranslation([HOME_NAMESPACE])

  return (
    <div className={s.transaction_item}>
      <div className={s.transaction_item_info}>
        <div className={s.label_wrapper}>
          <p className={s.transaction_item_info_name}>{capitalize(type)}</p>
          {description && (
            <div onClick={() => alert(description)}>
              <InfoIcon />
            </div>
          )}
        </div>
        <p className={s.transaction_item_info_date}>
          {dayjs(date).format('DD/MM/YYYY')}
        </p>
      </div>
      <div
        className={classNames(s.transaction_item_status, {
          [s.recieved]: status === 'approved' || status === 'completed',
          [s.failed]: status === 'rejected',
          [s.waiting]: status === 'pending',
        })}
      >
        <p className={s.transaction_item_status_money}>{amount} ₽</p>
        <p className={s.transaction_item_status_info}>
          {t(`wallet.transactionStatus.${status}`, { ns: HOME_NAMESPACE }) ||
            capitalize(status)}
        </p>
      </div>
    </div>
  )
}
