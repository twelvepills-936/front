import { useCallback, useMemo, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { themeParams, useSignal } from '@telegram-apps/sdk-react'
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
import { sendMetrikaGoal, MetrikaGoals } from '@/shared/utils/metrika'
import { recolorLottie } from '@/shared/utils/recolorLottie'
import { Transaction } from './components/Transaction/Transaction'
import s from './Wallet.module.scss'

export type TabValue = 'bank_account'

export type BankAccountInfo = {
  inn: string
  bank: string
  accountNumber: string
}

export const Wallet = () => {
  useBackButton()
  const { t } = useTranslation([WALLET_NAMESPACE])

  const { closeModal, openModal } = useModalQueue()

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

    if (
      !bankAccountInfo.inn ||
      !bankAccountInfo.bank ||
      !bankAccountInfo.accountNumber
    ) {
      alert('Пожалуйста, заполните все банковские реквизиты')
      return
    }

    createWithdrawalMutate({
      userId: user._id,
      method_type: 'bank_account',
      amount: wallet.balance_available,
      details: JSON.stringify(bankAccountInfo),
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
        details={JSON.stringify(bankAccountInfo)}
        onClick={handleWithdrawClick}
        type="bank_account"
      />
    </div>
  )
}
