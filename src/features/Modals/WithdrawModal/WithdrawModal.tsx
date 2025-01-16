import { FC, useMemo } from 'react'
import { BankAccountInfo, TabValue } from '@/pages/Wallet/Wallet'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import CloseIcon from '@/shared/assets/icons/ref_modal-icon.svg'
import { Button } from '@/shared/ui/Button/Button'
import Modal from '@/shared/ui/Modal'
import s from './WithdrawModal.module.scss'

export const WITHDRAW_MODAL = 'WITHDRAW_MODAL'

interface WithdrawModalProps {
  onClick: () => void
  details: string
  amount: number
  type: TabValue
}

export const WithdrawModal: FC<WithdrawModalProps> = (props) => {
  const { onClick, details, amount, type } = props

  const { closeModal } = useModalQueue()

  const bankAccountDetails = useMemo<BankAccountInfo>(() => {
    if (type !== 'bank_account') {
      return null
    }

    return JSON.parse(details)
  }, [details, type])

  console.log(bankAccountDetails)

  return (
    <Modal
      hapticOnClose={false}
      modalClass={s.modal}
      name={WITHDRAW_MODAL}
      withHapticFeedback
    >
      <div className={s.wrapper}>
        {type === 'crypto_wallet' ? (
          <div className={s.content}>
            <p className={s.title}>Receive your rewards </p>
            <span className={s.sub_title}>on USDT TRC-20 address</span>
            <span className={s.adress}>{details}</span>
            <Button onClick={onClick}>Receive {amount} USDT</Button>
          </div>
        ) : (
          <div className={s.content}>
            <p className={s.title}>Receive your rewards </p>
            <span className={s.sub_title} style={{ marginTop: '12px' }}>
              INN: {bankAccountDetails.inn}
            </span>
            <span className={s.sub_title}>Bank: {bankAccountDetails.bank}</span>
            <span className={s.sub_title} style={{ marginBottom: '12px' }}>
              Account number: {bankAccountDetails.accountNumber}
            </span>
            <Button onClick={onClick}>Receive {amount} USDT</Button>
          </div>
        )}

        <div
          className={s.close_btn}
          onClick={() => {
            closeModal(WITHDRAW_MODAL)
          }}
        >
          <CloseIcon />
        </div>
      </div>
    </Modal>
  )
}
