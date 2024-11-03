import { FC } from 'react'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import CloseIcon from '@/shared/assets/icons/ref_modal-icon.svg'
import { Button } from '@/shared/ui/Button/Button'
import Modal from '@/shared/ui/Modal'
import s from './RefModal.module.scss'

export const REF_MODAL = 'REF_MODAL'

interface WithdrawModalProps {
  onClick?: () => void
}

export const RefModal: FC<WithdrawModalProps> = (props) => {
  const { onClick } = props

  const { closeModal } = useModalQueue()

  return (
    <Modal
      hapticOnClose={false}
      modalClass={s.modal}
      name={REF_MODAL}
      withHapticFeedback
    >
      <div className={s.wrapper}>
        <div className={s.content}>
          <p className={s.title}>Invite friends</p>
          <span className={s.sub_title}>
            To earn 5% for each task completion
          </span>
          <div className={s.link_block}>
            <span className={s.link}>t.me/facebasebot?Kx0372...</span>
            <Button className={s.copy_btn}>Copy link</Button>
          </div>
          <span className={s.count_invited}>2 users invited</span>
          {/* <Button
            className={s.button}
            onClick={() => {
              onClick?.()
              closeModal(REF_MODAL)
            }}
          >
            <RefLinkIcon />
            Referral link
          </Button> */}
        </div>
        <div
          className={s.close_btn}
          onClick={() => {
            onClick?.()
            closeModal(REF_MODAL)
          }}
        >
          <CloseIcon />
        </div>
      </div>
    </Modal>
  )
}
