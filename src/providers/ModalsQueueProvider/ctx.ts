import { createContext } from 'react'
import { IModal } from './ModalsQueueProvider'

type ModalsQueueContextType = {
  modalsQueue: IModal[]
  openModal: (modalName: string) => void
  closeModal: (modalName?: string, time?: number) => void
}

export const ModalQueueContext = createContext<ModalsQueueContextType>({
  modalsQueue: [],
  openModal: () => {},
  closeModal: () => {},
})
