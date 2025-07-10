import { useCallback, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
// import { AnimatePresence, motion } from 'framer-motion'
import { openTelegramLink, viewport } from '@telegram-apps/sdk-react'
import Lottie from 'lottie-react'
import { useTranslation } from 'react-i18next'
import {
  WITHDRAW_MODAL,
  WithdrawModal,
} from '@/features/Modals/WithdrawModal/WithdrawModal'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { createWithdrawal } from '@/shared/api'
import FaceBasePlaceholder from '@/shared/assets/icons/facebase_placeholder.svg'
import animationData from '@/shared/assets/images/lottie/walletLottie.json'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import BackButton from '@/shared/ui/BackButton/BackButton'
import { Button } from '@/shared/ui/Button/Button'
// import { Tabs } from '@/shared/ui/Tabs/Tabs'
import { Transaction } from './components/Transaction/Transaction'
import s from './Wallet.module.scss'

export type TabValue = 'crypto_wallet' | 'bank_account'

export type BankAccountInfo = {
  inn: string
  bank: string
  accountNumber: string
}

const tabs = [
  { label: 'Crypto wallet', value: 'crypto_wallet' },
  { label: 'Bank account', value: 'bank_account' },
]

const SUPPORT_LINK = 'https://t.me/facebasesupport'

export const Wallet = () => {
  const { t } = useTranslation([HOME_NAMESPACE])

  const [activeTab] = useState(tabs[0])

  const { closeModal } = useModalQueue()

  const [address] = useState('')
  const [bankAccountInfo] = useState<BankAccountInfo>({
    inn: '',
    bank: '',
    accountNumber: '',
  })

  const { user, wallet, refetchWalletInfo } = useUserContext()

  const { mutate: createWithdrawalMutate } = useMutation({
    mutationKey: ['createWithdrawal'],
    mutationFn: createWithdrawal,
    onSuccess: () => {
      alert(t('wallet.withdrawalSuccessMessage', { ns: HOME_NAMESPACE }))
      refetchWalletInfo()
      closeModal(WITHDRAW_MODAL)
    },
  })

  // const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  //   setAddress(event.target.value)
  // }

  // const handleWithdrawInfoChange =
  //   (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
  //     setBankAccountInfo((prevState) => ({
  //       ...prevState,
  //       [field]: event.target.value,
  //     }))
  //   }

  // const isModalOpened = useMemo(() => {
  //   return modalsQueue.some(({ name }) => name === WITHDRAW_MODAL)
  // }, [modalsQueue])

  const handleWithdrawClick = () => {
    if (!user || !address || !wallet?.balance_available) {
      return
    }
    createWithdrawalMutate({
      userId: user._id,
      method_type: activeTab.value as TabValue,
      amount: wallet.balance_available,
      details:
        activeTab.value === 'crypto_wallet'
          ? address
          : JSON.stringify(bankAccountInfo),
    })
  }

  const handleMainButtonClick = useCallback(() => {
    // if (isModalOpened) {
    //   closeModal(WITHDRAW_MODAL)
    //   return
    // }
    // if (wallet?.balance_available === 0) {
    //   alert('Insufficient funds')
    //   return
    // }
    // openModal(WITHDRAW_MODAL)
    openTelegramLink(SUPPORT_LINK)
  }, [])

  return (
    <div
      className={`${s.wrapper} ${viewport.isFullscreen() ? s.full_screen : ''}`}
    >
      <BackButton />
      <div className={s.header}>
        <Lottie
          animationData={animationData}
          autoplay={true}
          loop={true}
          style={{ width: 80, height: 80 }}
        />
        <p className={s.header_info}>
          {t('wallet.myWallet', { ns: HOME_NAMESPACE })}
        </p>
        {/* <span>{t('receive_rewards', { ns: HOME_NAMESPACE })}</span> */}
      </div>
      <div className={s.connect_wrapper}>
        <div className={s.balance_info} style={{ marginBottom: '6px' }}>
          <p className={s.balance_count}> {wallet?.balance.toFixed(2)} ₽</p>
          <p className={s.balance_description}>
            {t('wallet.balance', { ns: HOME_NAMESPACE })}
          </p>
        </div>
        <div className={s.balance}>
          <div className={s.balance_info}>
            <p className={s.balance_count}> {wallet?.total_earned} ₽</p>
            <p className={s.balance_description}>
              {t('wallet.totalEarned', { ns: HOME_NAMESPACE })}
            </p>
          </div>
          <div className={s.balance_info}>
            <p className={s.balance_count}>{wallet?.balance_available} ₽</p>
            <p className={s.balance_description}>
              {t('wallet.readyToWithdraw', { ns: HOME_NAMESPACE })}
            </p>
          </div>
        </div>

        {/* <div className={s.wallet}>
          <p className={s.wallet_header}>Select withdraw method</p>
          <div className={s.wallet_content}>
            <Tabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              tabsData={tabs}
            />
          </div>{' '}
          <AnimatePresence>
            {activeTab.value === 'crypto_wallet' ? (
              <motion.div
                key="all_task"
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                initial={{ opacity: 0, x: 50 }}
                layout
                transition={{ duration: 0.2 }}
              >
                <div className={s.wallet_form}>
                  <p className={s.wallet_title}>Insert your ₽ TRC-20 address</p>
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
                    value={bankAccountInfo.inn}
                  />
                  <p className={s.wallet_title}>2. Bank</p>
                  <input
                    className={s.input}
                    onChange={handleWithdrawInfoChange('bank')}
                    placeholder="Enter Bank"
                    type="text"
                    value={bankAccountInfo.bank}
                  />
                  <p className={s.wallet_title}>3. Account number</p>
                  <input
                    className={s.input}
                    onChange={handleWithdrawInfoChange('accountNumber')}
                    placeholder="Enter Account Number"
                    type="text"
                    value={bankAccountInfo.accountNumber}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <Button className={s.receive_btn} onClick={handleMainButtonClick}>
            {t('withdraw', { ns: HOME_NAMESPACE })} {wallet?.balance_available}{' '}
            ₽
          </Button>
        </div> */}
      </div>
      <div className={s.container}>
        <Button className={s.receive_btn} onClick={handleMainButtonClick}>
          {t('withdraw', { ns: HOME_NAMESPACE })}
        </Button>
        <p className={s.withdraw_message}>
          {t('wallet.withdrawMessageLine1', { ns: HOME_NAMESPACE })}
          <br />
          {t('wallet.withdrawMessageLine2', { ns: HOME_NAMESPACE })}
        </p>
      </div>

      {wallet?.transactions && wallet.transactions.length > 0 ? (
        <div className={s.transaction}>
          <p className={s.transaction_title}>
            {t('transaction', { ns: HOME_NAMESPACE })}{' '}
          </p>
          <div className={s.transaction_items}>
            {wallet.transactions
              .map((transaction) => (
                <Transaction key={transaction._id} {...transaction} />
              ))
              .reverse()}
          </div>
        </div>
      ) : (
        <div className={s.empty_transactions}>
          <FaceBasePlaceholder />
          <p className={s.empty_transactions_description}>
            {t('wallet.noTransactionsMessage', { ns: HOME_NAMESPACE })}
          </p>
        </div>
      )}

      <WithdrawModal
        amount={wallet?.balance_available || 0}
        details={
          activeTab.value === 'crypto_wallet'
            ? address
            : JSON.stringify(bankAccountInfo)
        }
        onClick={handleWithdrawClick}
        type={activeTab.value as TabValue}
      />
    </div>
  )
}
