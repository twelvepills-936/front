import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  WITHDRAW_MODAL,
  WithdrawModal,
} from '@/features/Modals/WithdrawModal/WithdrawModal'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import FaceBaseIcon from '@/shared/assets/icons/face-base-icon.svg'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import BackButton from '@/shared/ui/BackButton/BackButton'
import { Button } from '@/shared/ui/Button/Button'
import { Tabs } from '@/shared/ui/Tabs/Tabs'
import { Transaction } from './components/Transaction/Transaction'
import { TABS_MOCK, TRANSATIONS_MOCK } from './mock'
import s from './Wallet.module.scss'

export const Wallet = () => {
  const { t } = useTranslation([HOME_NAMESPACE])

  const tabs = TABS_MOCK

  const [activeTab, setActiveTab] = useState(tabs[0].id)

  const { openModal, modalsQueue, closeModal } = useModalQueue()

  const [address, setAddress] = useState('')

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAddress(event.target.value)
  }

  // const handleSave = () => {}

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

  const walletData = TRANSATIONS_MOCK()

  return (
    <div className={s.wrapper}>
      <BackButton />
      <div className={s.header}>
        <FaceBaseIcon />
        <p className={s.header_info}>
          FaceBase {t('wallet', { ns: HOME_NAMESPACE })}
        </p>
        <span>{t('receive_rewards', { ns: HOME_NAMESPACE })}</span>
      </div>
      <div className={s.connect_wrapper}>
        <div className={s.balance}>
          <div className={s.balance_info}>
            <p className={s.balance_count}> 524 USDT</p>
            <p className={s.balance_description}>Total earned</p>
          </div>
          <div className={s.balance_info}>
            <p className={s.balance_count}> 248 USDT</p>
            <p className={s.balance_description}>Ready to withdrawd</p>
          </div>
        </div>

        <div className={s.wallet}>
          <p className={s.wallet_header}>Select withdraw method</p>
          <div className={s.wallet_content}>
            <Tabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              tabsData={tabs}
            />
          </div>{' '}
          <AnimatePresence>
            {activeTab === '1' ? (
              <motion.div
                key="all_task"
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                initial={{ opacity: 0, x: 50 }}
                layout
                transition={{ duration: 0.2 }}
              >
                <div className={s.wallet_form}>
                  <p className={s.wallet_title}>
                    Insert your USDT TRC-20 address
                  </p>
                  <input
                    className={s.input}
                    onChange={handleInputChange}
                    placeholder="Enter address"
                    type="text"
                    value={address}
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="completed"
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                initial={{ opacity: 0, x: 50 }}
                layout
                transition={{ duration: 0.2 }}
              >
                <div className={s.wallet_form}>
                  <p className={s.wallet_title}>1. INN</p>
                  <input
                    className={s.input}
                    onChange={handleInputChange}
                    placeholder="..."
                    type="text"
                  />
                  <p className={s.wallet_title}>2. Bank</p>
                  <input
                    className={s.input}
                    onChange={handleInputChange}
                    placeholder="..."
                    type="text"
                  />
                  <p className={s.wallet_title}>3. Account number</p>
                  <input
                    className={s.input}
                    onChange={handleInputChange}
                    placeholder="..."
                    type="text"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <Button className={s.receive_btn} onClick={handleMainButtonClick}>
            {t('withdraw', { ns: HOME_NAMESPACE })} 248 USDT
          </Button>
        </div>
      </div>
      <div className={s.transaction}>
        <p className={s.transaction_title}>
          {t('transaction', { ns: HOME_NAMESPACE })}{' '}
        </p>
        <div className={s.transaction_items}>
          {walletData.map((item) => (
            <Transaction transactionData={item} />
          ))}
        </div>
      </div>
      <WithdrawModal />
    </div>
  )
}
