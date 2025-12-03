import { FC, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { BankAccountInfo, TabValue } from '@/pages/Wallet/Wallet'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import CloseIcon from '@/shared/assets/icons/ref_modal-icon.svg'
import { WALLET_NAMESPACE } from '@/shared/constants/namespaces'
import { Button } from '@/shared/ui/Button/Button'
import Modal from '@/shared/ui/Modal'
import s from './WithdrawModal.module.scss'

export const WITHDRAW_MODAL = 'WITHDRAW_MODAL'

interface WithdrawModalProps {
  onClick: () => void
  details: string
  amount: number
  type: TabValue
}

export const WithdrawModal: FC<WithdrawModalProps> = (props) => {
  const { onClick, details, amount, type } = props
  const { t } = useTranslation([WALLET_NAMESPACE])

  const { closeModal } = useModalQueue()

  const bankAccountDetails = useMemo<BankAccountInfo | null>(() => {
    if (type !== 'bank_account') {
      return null
    }

    try {
      return JSON.parse(details)
    } catch (error) {
      console.error('Failed to parse bank account details:', error)
      return null
    }
  }, [details, type])

  console.log(bankAccountDetails)

  return (
    <Modal
      hapticOnClose={false}
      modalClass={s.modal}
      name={WITHDRAW_MODAL}
      withHapticFeedback
    >
      <div className={s.wrapper}>
        {type === 'crypto_wallet' ? (
          <div className={s.content}>
            <p className={s.title}>{t('withdrawModal.title')}</p>
            <span className={s.sub_title}>{t('withdrawModal.cryptoSubtitle')}</span>
            <span className={s.adress}>{details}</span>
            <Button onClick={onClick}>
              {t('withdrawModal.receiveButton')} {amount}₽
            </Button>
          </div>
        ) : (
          <div className={s.content}>
            <p className={s.title}>{t('withdrawModal.title')}</p>
            {bankAccountDetails ? (
              <>
                <span className={s.sub_title} style={{ marginTop: '12px' }}>
                  {t('withdrawModal.bankAccount.inn')}: {bankAccountDetails.inn}
                </span>
                <span className={s.sub_title}>
                  {t('withdrawModal.bankAccount.bank')}: {bankAccountDetails.bank}
                </span>
                <span className={s.sub_title} style={{ marginBottom: '12px' }}>
                  {t('withdrawModal.bankAccount.accountNumber')}: {bankAccountDetails.accountNumber}
                </span>
                <Button onClick={onClick}>
                  {t('withdrawModal.receiveButton')} {amount} ₽
                </Button>
              </>
            ) : (
              <span className={s.sub_title}>Заполните банковские реквизиты</span>
            )}
          </div>
        )}

        <div
          className={s.close_btn}
          onClick={() => {
            closeModal(WITHDRAW_MODAL)
          }}
        >
          <CloseIcon />
        </div>
      </div>
    </Modal>
  )
}
