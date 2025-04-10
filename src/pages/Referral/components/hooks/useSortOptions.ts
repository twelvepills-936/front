import { useTranslation } from 'react-i18next'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'

export const useSortOptions = () => {
  const { t } = useTranslation(HOME_NAMESPACE)

  return [
    {
      label: t('referral.sort.byRegistrationDate'),
      value: 'createdAt_desc',
    },
    {
      label: t('referral.sort.byRewardAmount'),
      value: 'reward_desc',
    },
  ]
}
