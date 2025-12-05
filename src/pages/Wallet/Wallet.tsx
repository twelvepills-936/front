import { useCallback, useMemo, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { themeParams, useSignal } from '@telegram-apps/sdk-react'
import { AnimatePresence, motion } from 'framer-motion'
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
import { WALLET_NAMESPACE } from '@/shared/constants/namespaces'
import { useBackButton } from '@/shared/hooks/useBackButton'
import { Button } from '@/shared/ui/Button/Button'
import { Tabs } from '@/shared/ui/Tabs/Tabs'
import { sendMetrikaGoal, MetrikaGoals } from '@/shared/utils/metrika'
import { recolorLottie } from '@/shared/utils/recolorLottie'
import { Transaction } from './components/Transaction/Transaction'
import s from './Wallet.module.scss'

export type TabValue = 'crypto_wallet' | 'bank_account'

export type BankAccountInfo = {
  inn: string
  bank: string
  accountNumber: string
}

export const Wallet = () => {
  useBackButton()
  const { t } = useTranslation([WALLET_NAMESPACE])

  const tabs = [
    { label: t('tabs.cryptoWallet'), value: 'crypto_wallet' },
    { label: t('tabs.bankAccount'), value: 'bank_account' },
  ]
  const [activeTab, setActiveTab] = useState(tabs[0])

  const { closeModal, openModal } = useModalQueue()

  const [address, setAddress] = useState('')
  const [bankAccountInfo, setBankAccountInfo] = useState<BankAccountInfo>({
    inn: '',
    bank: '',
    accountNumber: '',
  })

  const { user, wallet, refetchWalletInfo } = useUserContext()

  const textColor = useSignal(themeParams.textColor)

  const { mutate: createWithdrawalMutate } = useMutation({
    mutationKey: ['createWithdrawal'],
    mutationFn: createWithdrawal,
    onSuccess: (_data, variables) => {
      sendMetrikaGoal(MetrikaGoals.WITHDRAW_SUCCESS, {
        amount: variables.amount,
        method: variables.method_type,
      })
      alert(t('withdrawalSuccessMessage'))
      refetchWalletInfo()
      closeModal(WITHDRAW_MODAL)
    },
  })

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAddress(event.target.value)
  }

  const handleWithdrawInfoChange =
    (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setBankAccountInfo((prevState) => ({
        ...prevState,
        [field]: event.target.value,
      }))
    }

  const handleWithdrawClick = () => {
    if (!user || !wallet?.balance_available) {
      alert('Недостаточно данных для вывода средств')
      return
    }

    // Validate based on withdrawal method
    if (activeTab.value === 'crypto_wallet') {
      if (!address) {
        alert('Пожалуйста, введите адрес кошелька')
        return
      }
    } else {
      if (
        !bankAccountInfo.inn ||
        !bankAccountInfo.bank ||
        !bankAccountInfo.accountNumber
      ) {
        alert('Пожалуйста, заполните все банковские реквизиты')
        return
      }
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
    if (!wallet) {
      alert('Загрузка данных кошелька...')
      return
    }
    if (!wallet?.balance_available || wallet?.balance_available === 0) {
      alert(t('insufficientFunds'))
      return
    }
    sendMetrikaGoal(MetrikaGoals.WITHDRAW_OPEN, {
      amount: wallet.balance_available,
    })
    openModal(WITHDRAW_MODAL)
  }, [wallet, openModal, t])

  const coloredAnimation = useMemo(() => {
    if (!textColor) return animationData

    return recolorLottie(animationData, textColor)
  }, [textColor])

  return (
    <div className={s.wrapper}>
      <div className={s.header}>
        <Lottie
          animationData={coloredAnimation}
          autoplay={true}
          loop={true}
          style={{ width: 80, height: 80 }}
        />
        <p className={s.header_info}>{t('myWallet')}</p>
        {/* <span>{t('receive_rewards', { ns: HOME_NAMESPACE })}</span> */}
      </div>
      <div className={s.connect_wrapper}>
        <div className={s.balance}>
          <div className={s.balance_info}>
            <p className={s.balance_count}>
              {wallet?.total_earned?.toFixed(2) || '0.00'} ₽
            </p>
            <p className={s.balance_description}>{t('totalEarned')}</p>
          </div>
          <div className={s.balance_info}>
            <p className={s.balance_count}>
              {wallet?.balance?.toFixed(2) || '0.00'} ₽
            </p>
            <p className={s.balance_description}>{t('totalBalance')}</p>
          </div>
        </div>

        <div className={s.wallet}>
          <p className={s.wallet_header}>Выберите способ вывода</p>
          <div className={s.wallet_content}>
            <Tabs activeTab={activeTab} onChange={setActiveTab} tabs={tabs} />
          </div>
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
                  <p className={s.wallet_title}>Введите ваш ₽ TRC-20 адрес</p>
                  <input
                    className={s.input}
                    onChange={handleInputChange}
                    placeholder="Введите адрес"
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
                  <p className={s.wallet_title}>1. ИНН</p>
                  <input
                    className={s.input}
                    onChange={handleWithdrawInfoChange('inn')}
                    placeholder="Введите ИНН"
                    type="text"
                    value={bankAccountInfo.inn}
                  />
                  <p className={s.wallet_title}>2. Банк</p>
                  <input
                    className={s.input}
                    onChange={handleWithdrawInfoChange('bank')}
                    placeholder="Введите название банка"
                    type="text"
                    value={bankAccountInfo.bank}
                  />
                  <p className={s.wallet_title}>3. Номер счета</p>
                  <input
                    className={s.input}
                    onChange={handleWithdrawInfoChange('accountNumber')}
                    placeholder="Введите номер счета"
                    type="text"
                    value={bankAccountInfo.accountNumber}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <div className={s.container}>
        <Button className={s.receive_btn} onClick={handleMainButtonClick}>
          {t('withdraw')}
        </Button>
      </div>

      {wallet?.transactions && wallet.transactions.length > 0 ? (
        <div className={s.transaction}>
          <p className={s.transaction_title}>{t('transactions')}</p>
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
            {t('noTransactionsMessage')}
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
