import { useCallback, useMemo, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  WITHDRAW_MODAL,
  WithdrawModal,
} from '@/features/Modals/WithdrawModal/WithdrawModal'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { createWithdrawal } from '@/shared/api'
import FaceBaseIcon from '@/shared/assets/icons/face-base-icon.svg'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import BackButton from '@/shared/ui/BackButton/BackButton'
import { Button } from '@/shared/ui/Button/Button'
import { Tabs } from '@/shared/ui/Tabs/Tabs'
import { Transaction } from './components/Transaction/Transaction'
import s from './Wallet.module.scss'

const tabs = [
  { id: '1', name: 'Crypto wallet' },
  { id: '2', name: 'Bank account' },
]

export const Wallet = () => {
  const { t } = useTranslation([HOME_NAMESPACE])

  const [activeTab, setActiveTab] = useState(tabs[0].id)

  const { openModal, modalsQueue, closeModal } = useModalQueue()

  const [address, setAddress] = useState('')
  const [withdrawInfo, setWithdrawInfo] = useState({
    inn: '',
    bank: '',
    accountNumber: '',
  })

  const { user, wallet, refetchWalletInfo } = useUserContext()

  const { mutate: createWithdrawalMutate } = useMutation({
    mutationKey: ['createWithdrawal'],
    mutationFn: createWithdrawal,
    onSuccess: () => {
      alert(
        'Your withdrawal request has been successfully accepted. the average time to receive funds is from 1 to 24 hours.'
      )
      refetchWalletInfo()
      closeModal(WITHDRAW_MODAL)
    },
  })

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAddress(event.target.value)
  }

  const handleWithdrawInfoChange =
    (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setWithdrawInfo((prevState) => ({
        ...prevState,
        [field]: event.target.value,
      }))
    }

  const isModalOpened = useMemo(() => {
    return modalsQueue.some(({ name }) => name === WITHDRAW_MODAL)
  }, [modalsQueue])

  //TODO: вынести на бекенд
  const totalEarnedAmount = useMemo(() => {
    if (!wallet) {
      return 0
    }

    return wallet.transactions.reduce((acc, curr) => {
      if (curr.type === 'withdrawal') {
        return acc
      }

      return acc + curr.amount
    }, 0)
  }, [wallet])

  //TODO: вынести на бекенд
  const readyToWithdrawAmount = useMemo(() => {
    if (!wallet) {
      return 0
    }

    return wallet.transactions.reduce((acc, curr) => {
      if (curr.type === 'withdrawal' || curr.status !== 'completed') {
        return acc - curr.amount
      }

      return acc + curr.amount
    }, 0)
  }, [wallet])

  const handleWithdrawClick = () => {
    if (!user || !address) {
      return
    }
    createWithdrawalMutate({
      userId: user._id,
      method_type: 'crypto_wallet',
      amount: readyToWithdrawAmount,
      details: address,
      withdrawInfo,
    })
  }

  const handleMainButtonClick = useCallback(() => {
    if (isModalOpened) {
      closeModal(WITHDRAW_MODAL)

      return
    }

    if (readyToWithdrawAmount === 0) {
      alert('Insufficient funds')

      return
    }

    openModal(WITHDRAW_MODAL)
  }, [closeModal, isModalOpened, openModal, readyToWithdrawAmount])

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
            <p className={s.balance_count}> {totalEarnedAmount} USDT</p>
            <p className={s.balance_description}>Total earned</p>
          </div>
          <div className={s.balance_info}>
            <p className={s.balance_count}>{readyToWithdrawAmount} USDT</p>
            <p className={s.balance_description}>Ready to withdraw</p>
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
                    onChange={handleWithdrawInfoChange('inn')}
                    placeholder="Enter INN"
                    type="text"
                    value={withdrawInfo.inn}
                  />
                  <p className={s.wallet_title}>2. Bank</p>
                  <input
                    className={s.input}
                    onChange={handleWithdrawInfoChange('bank')}
                    placeholder="Enter Bank"
                    type="text"
                    value={withdrawInfo.bank}
                  />
                  <p className={s.wallet_title}>3. Account number</p>
                  <input
                    className={s.input}
                    onChange={handleWithdrawInfoChange('accountNumber')}
                    placeholder="Enter Account Number"
                    type="text"
                    value={withdrawInfo.accountNumber}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <Button className={s.receive_btn} onClick={handleMainButtonClick}>
            {t('withdraw', { ns: HOME_NAMESPACE })} {readyToWithdrawAmount} USDT
          </Button>
        </div>
      </div>
      <div className={s.transaction}>
        <p className={s.transaction_title}>
          {t('transaction', { ns: HOME_NAMESPACE })}{' '}
        </p>
        <div className={s.transaction_items}>
          {wallet?.transactions
            .map((transaction) => (
              <Transaction key={transaction._id} {...transaction} />
            ))
            .reverse()}
        </div>
      </div>
      <WithdrawModal
        amount={readyToWithdrawAmount}
        details={address}
        onClick={handleWithdrawClick}
      />
    </div>
  )
}
