import { useTranslation } from 'react-i18next'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { HOME_NAMESPACE, COMMON_NAMESPACE } from '@/shared/constants/namespaces'
import { AppRoutes } from '@/shared/constants/routes'

// Default XP amount for new users. 
// IMPORTANT: On backend, ensure new users are created with xp: 0 in the database
const USER_XP_AMOUNT = 0

export const useProfileActionsData = () => {
  const { t } = useTranslation([HOME_NAMESPACE, COMMON_NAMESPACE])

  const { wallet, user } = useUserContext()

  // Use XP from API if available, otherwise default to 0
  const userXp = user?.xp ?? USER_XP_AMOUNT

  const defaultBlocks = [
    {
      value: `${wallet?.balance || 0} ₽`,
      title: t('profileActions.walletTitle', { ns: HOME_NAMESPACE }),
      bg: 'linear-gradient(135deg, #CE9FFC 0%, #7367F0 100%)',
      url: AppRoutes.Wallet,
    },
    {
      value: `${userXp} XP`,
      title: t('profileActions.rating', { ns: HOME_NAMESPACE }),
      bg: 'linear-gradient(135deg, #00E7F7 0%, #00C2F1 100%)',
      url: AppRoutes.Leaderboard,
    },

    {
      title: t('profileActions.taskManagement', { ns: HOME_NAMESPACE }),
      bg: 'linear-gradient(135deg, #FF6A28 0%, #FE2F57 100%)',
      url: AppRoutes.UserTasks,
    },
    {
      title: t('profileActions.referralProgram', { ns: HOME_NAMESPACE }),
      bg: 'linear-gradient(135deg, #04CE9B 0%, #64E408 100%)',
      url: AppRoutes.Referral,
    },
  ]

  return {
    default: defaultBlocks,
  }
}
