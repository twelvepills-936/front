import { FC } from 'react'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import CloseIcon from '@/shared/assets/icons/ref_modal-icon.svg'
import { Button } from '@/shared/ui/Button/Button'
import Modal from '@/shared/ui/Modal'
import s from './WithdrawModal.module.scss'

export const WITHDRAW_MODAL = 'WITHDRAW_MODAL'

interface WithdrawModalProps {
  onClick?: () => void
}

export const WithdrawModal: FC<WithdrawModalProps> = (props) => {
  const { onClick } = props

  const { closeModal } = useModalQueue()

  return (
    <Modal
      hapticOnClose={false}
      modalClass={s.modal}
      name={WITHDRAW_MODAL}
      withHapticFeedback
    >
      <div className={s.wrapper}>
        <div className={s.content}>
          <p className={s.title}>Receive your rewards </p>
          <span className={s.sub_title}>on USDT TON address</span>
          <span className={s.adress}>
            UQCOyRg7Q_xqXyZDnbT-uN-It7rYDuuzIL21aD75...
          </span>
          <Button>Receive 248 USDT</Button>
        </div>
        <div
          className={s.close_btn}
          onClick={() => {
            onClick?.()
            closeModal(WITHDRAW_MODAL)
          }}
        >
          <CloseIcon />
        </div>
      </div>
    </Modal>
  )
}
