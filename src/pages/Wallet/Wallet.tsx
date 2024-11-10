import { useCallback, useMemo } from 'react'
import {
  WITHDRAW_MODAL,
  WithdrawModal,
} from '@/features/Modals/WithdrawModal/WithdrawModal'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import FaceBaseIcon from '@/shared/assets/icons/face-base-icon.svg'
import BackButton from '@/shared/ui/BackButton/BackButton'
import { Button } from '@/shared/ui/Button/Button'
import Alert from '@images/alert.png'
import { Transaction } from './components/Transaction/Transaction'
import { TRANSATIONS_MOCK } from './mock'
import s from './Wallet.module.scss'

export const Wallet = () => {
  const { openModal, modalsQueue, closeModal } = useModalQueue()

  const isModalOpened = useMemo(() => {
    return modalsQueue.some(({ name }) => name === WITHDRAW_MODAL)
  }, [modalsQueue])

  const handleMainButtonClick = useCallback(() => {
    if (isModalOpened) {
      closeModal(WITHDRAW_MODAL)

      return
    }

    openModal(WITHDRAW_MODAL)
  }, [closeModal, isModalOpened, openModal])

  return (
    <div className={s.wrapper}>
      <BackButton />
      <div className={s.header}>
        <FaceBaseIcon />
        <p className={s.header_info}>FaceBase wallet</p>
        <span>Receive your rewards on USDT TON address</span>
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
        <Button className={s.receive_btn} onClick={handleMainButtonClick}>
          Withdraw 248 USDT
        </Button>
      </div>
      <div className={s.transaction}>
        <p className={s.transaction_title}>Transaction</p>
        <div className={s.transaction_items}>
          {TRANSATIONS_MOCK.map((item) => (
            <Transaction transactionData={item} />
          ))}
        </div>
      </div>
      <WithdrawModal />
    </div>
  )
}
