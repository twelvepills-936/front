import {
  createContext,
  FC,
  PropsWithChildren,
  useContext,
  useState,
} from 'react'
import { useQuery } from '@tanstack/react-query'
import { checkUserRegistration, getUser, getUserWallet } from '@/shared/api'
import { IUser, IWallet } from '@/shared/api/types'

type UserContextType = {
  user: IUser | null
  refetchUserInfo: () => void
  wallet: IWallet | null
  refetchWalletInfo: () => void
  isStartParamNavigateDone: boolean
  updateStartParamNavigateDone: (isNavigated: boolean) => void
}

const UserContext = createContext<UserContextType>({
  user: null,
  refetchUserInfo: () => {},
  wallet: null,
  refetchWalletInfo: () => {},
  isStartParamNavigateDone: false,
  updateStartParamNavigateDone: () => {},
})

export const UserProvider: FC<PropsWithChildren> = (props) => {
  const { children } = props

  const [isStartParamNavigateDone, setIsStartParamNavigateDone] =
    useState<boolean>(false)

  const { data: userData, refetch: refetchUserInfo } = useQuery({
    queryKey: ['userInfo'],
    queryFn: async () => {
      try {
        return await getUser()
      } catch (error) {
        // Silently handle user fetch errors - user might not be registered yet
        // Return null to prevent app crash
        console.warn('Failed to fetch user:', error)
        return null
      }
    },
    retry: false, // Don't retry on error to prevent infinite loops
  })

  // Check registration and refetch user data after registration
  useQuery({
    queryKey: ['registration'],
    queryFn: async () => {
      try {
        const result = await checkUserRegistration()
        // Refetch user data after registration to get updated referrals list
        if (result) {
          setTimeout(() => {
            refetchUserInfo()
          }, 1000) // Small delay to ensure backend processed the registration
        }
        return result
      } catch (error) {
        // Silently handle registration errors - user might already be registered
        // or API might not be available
        console.warn('Registration check failed:', error)
        return null
      }
    },
    enabled: !localStorage.getItem('isRegistered'),
    retry: false, // Don't retry on error
  })

  const { data: userWalletData, refetch: refetchWalletInfo } = useQuery({
    queryKey: ['userWalletInfo', userData?._id],
    queryFn: async () => {
      try {
        if (!userData?._id) return null
        return await getUserWallet(userData._id)
      } catch (error) {
        // Silently handle wallet fetch errors
        console.warn('Failed to fetch wallet:', error)
        return null
      }
    },
    enabled: !!userData?._id,
    retry: false,
  })

  return (
    <UserContext.Provider
      value={{
        user: userData || null,
        refetchUserInfo,
        wallet: userWalletData || null,
        refetchWalletInfo,
        isStartParamNavigateDone,
        updateStartParamNavigateDone: setIsStartParamNavigateDone,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}

export const useUserContext = () => useContext(UserContext)
