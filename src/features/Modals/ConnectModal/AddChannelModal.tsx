import { FC } from 'react'
import {
  platformOptions,
  useOptionsInterest,
  useOptionsLocation,
} from '@/pages/Home/mock'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import CloseIcon from '@/shared/assets/icons/ref_modal-icon.svg'
import { Button } from '@/shared/ui/Button/Button'
import Modal from '@/shared/ui/Modal'
import { SortType } from '@/shared/ui/SortType/SortType'
import s from './AddChannelModal.module.scss'

export const ADD_CHANNEL_MODAL = 'ADD_CHANNEL_MODAL'

interface AddChannelModalProps {
  onClick?: () => void
}

export const AddChannelModal: FC<AddChannelModalProps> = (props) => {
  const { onClick } = props

  const { closeModal } = useModalQueue()

  const optionsInterest = useOptionsInterest()

  const optionsLocation = useOptionsLocation()

  return (
    <Modal
      hapticOnClose={false}
      modalClass={s.modal}
      name={ADD_CHANNEL_MODAL}
      withHapticFeedback
    >
      <div className={s.wrapper}>
        <div className={s.content}>
          <p className={s.title}>About</p>
        </div>
        <div className={s.types}>
          <div className={s.card}>
            <div className={s.type_item}>
              <span className={s.title_item}>Channel</span>
              <span className={s.login}>Name</span>
            </div>

            <div className={s.type_item}>
              <span className={s.title_item}>Platform</span>
              <SortType
                activeOption={'Telegram'}
                onChange={() => {}}
                options={platformOptions}
              />
            </div>
            <div className={s.line} />
            <div className={s.type_item}>
              <span className={s.title_item}>Login</span>
              <span className={s.login}>@login</span>
            </div>
          </div>
        </div>
        <p className={s.sub_title}>Settings</p>
        <div className={s.types}>
          <div className={s.card}>
            <div className={s.type_item}>
              <span className={s.title_item}>Type</span>
              <SortType
                activeOption={'Personal blog'}
                onChange={() => {}}
                options={optionsInterest}
              />
            </div>
            <div className={s.line} />
            <div className={s.type_item}>
              <span className={s.title_item}>Theme</span>
              <SortType
                activeOption={'Travel, Business'}
                onChange={() => {}}
                options={optionsInterest}
              />
            </div>
            <div className={s.line} />
            <div className={s.type_item}>
              <span className={s.title_item}>Location</span>
              <SortType
                activeOption={'Dubai'}
                onChange={() => {}}
                options={optionsLocation}
              />
            </div>
          </div>
        </div>
        <Button className={s.add_btn}>Add channel</Button>
        <div
          className={s.close_btn}
          onClick={() => {
            onClick?.()
            closeModal(ADD_CHANNEL_MODAL)
          }}
        >
          <CloseIcon />
        </div>
      </div>
    </Modal>
  )
}
