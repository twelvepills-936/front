import { useCallback, useMemo } from 'react'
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
import Alert from '@images/alert.png'
import { Transaction } from './components/Transaction/Transaction'
import { TRANSATIONS_MOCK } from './mock'
import s from './Wallet.module.scss'

export const Wallet = () => {
  const { t } = useTranslation([HOME_NAMESPACE])

  const { openModal, modalsQueue, closeModal } = useModalQueue()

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
        <div className={s.connect}>
          <div className={s.connect_info}>
            <img alt="Alert" height={28} src={Alert} />
            <div className={s.connect_info_wallet}>
              <p className={s.connect_info_wallet_title}>
                {t('connect_wallet', { ns: HOME_NAMESPACE })}
              </p>
              <p className={s.connect_info_wallet_subtitle}>
                {t('to_receive_rewards', { ns: HOME_NAMESPACE })}
              </p>
            </div>
          </div>
          <div className={s.connect_btn}>
            {' '}
            {t('connect', { ns: HOME_NAMESPACE })}
          </div>
        </div>
        <Button className={s.receive_btn} onClick={handleMainButtonClick}>
          {t('withdraw', { ns: HOME_NAMESPACE })} 248 USDT
        </Button>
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
