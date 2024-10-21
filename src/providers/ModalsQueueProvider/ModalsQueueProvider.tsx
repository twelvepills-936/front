import { FC, PropsWithChildren, useCallback, useContext, useState } from 'react'
import { ModalQueueContext } from './ctx'

export interface IModal {
  opened: boolean
  name: string
}

export const ModalQueueProvider: FC<PropsWithChildren> = ({ children }) => {
  const [modalsQueue, setModalsQueue] = useState<IModal[]>([])

  const handleOpenModal = useCallback((modalName: string) => {
    setModalsQueue((prev) => [...prev, { opened: true, name: modalName }])
  }, [])

  const handleCloseModal = useCallback(
    (modalName?: string, time: number = 300) => {
      setModalsQueue((prev) =>
        prev.map((item) =>
          item.name === modalName ? { ...item, opened: false } : item
        )
      )
      const openModal = () => {
        setModalsQueue((prev) =>
          prev.filter((modal) => modal.name !== modalName)
        )
      }
      if (time === 0) openModal()
      else setTimeout(openModal, time)
    },
    []
  )

  return (
    <ModalQueueContext.Provider
      value={{
        modalsQueue,
        openModal: handleOpenModal,
        closeModal: handleCloseModal,
      }}
    >
      {children}
    </ModalQueueContext.Provider>
  )
}

export const useModalQueue = () => {
  return useContext(ModalQueueContext)
}
