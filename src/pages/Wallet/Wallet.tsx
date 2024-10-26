import BackButton from '@/shared/ui/BackButton/BackButton'
import Alert from '@images/alert.png'
import Avatat from '@images/Avatar.png'
import { Transaction } from './components/Transaction/Transaction'
import { TRANSATIONS_MOCK } from './mock'
import s from './Wallet.module.scss'

export const Wallet = () => {
  return (
    <div className={s.wrapper}>
      <BackButton />
      <div className={s.header}>
        <img alt="Avatar" className={s.header_avatar} src={Avatat} />
        <p className={s.header_balance}>105 USDT</p>
        <p className={s.header_info}>FaceBase wallet</p>
      </div>
      <div className={s.connect_wrapper}>
        <div className={s.connect}>
          <div className={s.connect_info}>
            <img alt="Alert" height={28} src={Alert} />
            <div className={s.connect_info_wallet}>
              <p className={s.connect_info_wallet_title}>Connect wallet</p>
              <p className={s.connect_info_wallet_subtitle}>
                To receive FaceBase rewards
              </p>
            </div>
          </div>
          <div className={s.connect_btn}>Connect</div>
        </div>
      </div>
      <div className={s.transaction}>
        <p className={s.transaction_title}>Transaction</p>
        <div className={s.transaction_items}>
          {TRANSATIONS_MOCK.map((item) => (
            <Transaction transactionData={item} />
          ))}
        </div>
      </div>
    </div>
  )
}
