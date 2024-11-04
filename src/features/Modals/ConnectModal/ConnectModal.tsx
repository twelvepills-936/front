import { FC } from 'react'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import CloseIcon from '@/shared/assets/icons/ref_modal-icon.svg'
import { Button } from '@/shared/ui/Button/Button'
import Modal from '@/shared/ui/Modal'
import { SortType } from '@/shared/ui/SortType/SortType'
import s from './ConnectModal.module.scss'

export const CONNECT_MODAL = 'CONNECT_MODAL'

interface ConnectModalProps {
  onClick?: () => void
}

export const ConnectModal: FC<ConnectModalProps> = (props) => {
  const { onClick } = props

  const { closeModal } = useModalQueue()

  return (
    <Modal
      hapticOnClose={false}
      modalClass={s.modal}
      name={CONNECT_MODAL}
      withHapticFeedback
    >
      <div className={s.wrapper}>
        <div className={s.content}>
          <p className={s.title}>Channel information</p>
        </div>
        <div className={s.types}>
          <div className={s.card}>
            <div className={s.type_item}>
              <span className={s.title_item}>Platform</span>
              <SortType
                activeOption={'Telegram'}
                onChange={() => {}}
                options={['Telegram']}
              />
            </div>
            <div className={s.line} />
            <div className={s.type_item}>
              <span className={s.title_item}>Login</span>
              <span className={s.login}>@login</span>
            </div>
          </div>
        </div>
        <p className={s.sub_title}>Additional information</p>
        <div className={s.types}>
          <div className={s.card}>
            <div className={s.type_item}>
              <span className={s.title_item}>Type</span>
              <SortType
                activeOption={'Personal blog'}
                onChange={() => {}}
                options={['Personal blog']}
              />
            </div>
            <div className={s.line} />
            <div className={s.type_item}>
              <span className={s.title_item}>Interests</span>
              <SortType
                activeOption={'Travel, Business'}
                onChange={() => {}}
                options={['Travel Business']}
              />
            </div>
            <div className={s.line} />
            <div className={s.type_item}>
              <span className={s.title_item}>Location</span>
              <SortType
                activeOption={'Dubai'}
                onChange={() => {}}
                options={['Dubai']}
              />
            </div>
            <div className={s.line} />
            <div className={s.type_item}>
              <span className={s.title_item}>Language</span>
              <SortType
                activeOption={'Russian'}
                onChange={() => {}}
                options={['Russian']}
              />
            </div>
          </div>
        </div>
        <Button className={s.add_btn}>Add channel</Button>
        <div
          className={s.close_btn}
          onClick={() => {
            onClick?.()
            closeModal(CONNECT_MODAL)
          }}
        >
          <CloseIcon />
        </div>
      </div>
    </Modal>
  )
}
