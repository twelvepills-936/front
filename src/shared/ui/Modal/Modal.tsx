import { Dispatch, FC, PropsWithChildren, SetStateAction, useEffect, useMemo } from 'react'
import classNames from 'classnames'
import { AnimatePresence, MotionStyle, motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import s from './Modal.module.scss'

interface ModalProps {
  isOpen?: boolean
  setOpen?: Dispatch<SetStateAction<boolean>>
  css?: MotionStyle
  modalClass?: string
  withHapticFeedback?: boolean
  name?: string
  hapticOnClose?: boolean
  onOpen?: () => void
}

const container = document.getElementById('modal')

export const Modal: FC<PropsWithChildren<ModalProps>> = (props) => {
  const { modalsQueue, closeModal } = useModalQueue()

  const { name, children, isOpen, setOpen, css, modalClass, onOpen } = props

  const activeModal = useMemo(() => modalsQueue[0], [modalsQueue])
  
  const isModalOpen = (activeModal?.name === name && activeModal?.opened) || isOpen

  useEffect(() => {
    if (isModalOpen && onOpen) {
      onOpen()
    }
  }, [isModalOpen, onOpen])

  if (!container) return null

  return createPortal(
    <>
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            animate={{ opacity: 1 }}
            className={s.overlay}
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={() => (setOpen ? setOpen(false) : closeModal(name, 300))}
            transition={{ duration: 0.3, ease: 'linear' }}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            className={classNames(s.modal, modalClass)}
            exit={{ opacity: 0, transform: 'translateY(100px)' }}
            initial={{ opacity: 0, transform: 'translateY(100px)' }}
            style={css}
            transition={{ duration: 0.3, ease: 'linear' }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>,
    container
  )
}
