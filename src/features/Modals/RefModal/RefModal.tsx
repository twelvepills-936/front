import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import CloseIcon from '@/shared/assets/icons/ref_modal-icon.svg'
import { COMMON_NAMESPACE } from '@/shared/constants/namespaces'
import { Button } from '@/shared/ui/Button/Button'
import Modal from '@/shared/ui/Modal'
import s from './RefModal.module.scss'

export const REF_MODAL = 'REF_MODAL'

interface WithdrawModalProps {
  onClick?: () => void
}

export const RefModal: FC<WithdrawModalProps> = (props) => {
  const { onClick } = props
  const { t } = useTranslation([COMMON_NAMESPACE])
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
          <p className={s.title}>{t('referral.modal.title')}</p>
          <span className={s.sub_title}>
            {t('referral.modal.subtitle')}
          </span>
          <div className={s.link_block}>
            <span className={s.link}>t.me/facebasebot?Kx0...</span>
            <Button className={s.copy_btn}>{t('referral.modal.copyLink')}</Button>
          </div>
          <span className={s.count_invited}>{t('referral.modal.usersInvited', { count: 2 })}</span>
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
