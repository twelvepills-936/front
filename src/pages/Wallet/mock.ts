import { useTranslation } from 'react-i18next'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'

export const TRANSATIONS_MOCK = () => {
  const { t } = useTranslation([HOME_NAMESPACE])
  return [
    {
      id: 1,
      user_name: 'Withdrawal',
      date: '01.01.2024',
      status: t('status_received'),
      money: 123,
    },
    {
      id: 2,
      user_name: 'Withdrawal',
      date: '01.01.2024',
      status: t('status_failed'),
      money: 123,
    },
    {
      id: 3,
      user_name: 'Withdrawal',
      date: '01.01.2024',
      status: t('status_waiting'),
      money: 123,
    },
    {
      id: 4,
      user_name: 'Withdrawal',
      date: '01.01.2024',
      status: t('status_received'),
      money: 123,
    },
    {
      id: 5,
      user_name: 'Withdrawal',
      date: '01.01.2024',
      status: t('status_failed'),
      money: 123,
    },
    {
      id: 6,
      user_name: 'Withdrawal',
      date: '01.01.2024',
      status: t('status_waiting'),
      money: 123,
    },
    {
      id: 7,
      user_name: 'Withdrawal',
      date: '01.01.2024',
      status: t('status_received'),
      money: 123,
    },
    {
      id: 8,
      user_name: 'Withdrawal',
      date: '01.01.2024',
      status: t('status_failed'),
      money: 123,
    },
    {
      id: 9,
      user_name: 'Withdrawal',
      date: '01.01.2024',
      status: t('status_waiting'),
      money: 123,
    },
    {
      id: 10,
      user_name: 'Withdrawal',
      date: '01.01.2024',
      status: t('status_received'),
      money: 123,
    },
  ]
}

export const TABS_MOCK = [
  { id: '1', name: 'Crypto wallet' },
  { id: '2', name: 'Bank account' },
]
