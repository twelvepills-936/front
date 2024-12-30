import { createContext, FC, PropsWithChildren, useContext } from 'react'
import { useQuery } from '@tanstack/react-query'
import { checkUserRegistration, getUser, getUserWallet } from '@/shared/api'
import { IUser, IWallet } from '@/shared/api/types'

type UserContextType = {
  user: IUser | null
  refetchUserInfo: () => void
  wallet: IWallet | null
  refetchWalletInfo: () => void
}

const UserContext = createContext<UserContextType>({
  user: null,
  refetchUserInfo: () => {},
  wallet: null,
  refetchWalletInfo: () => {},
})

export const UserProvider: FC<PropsWithChildren> = (props) => {
  const { children } = props

  useQuery({
    queryKey: ['registration'],
    queryFn: checkUserRegistration,
    // enabled: !localStorage.getItem('isRegistered'),
  })

  const { data: userData, refetch: refetchUserInfo } = useQuery({
    queryKey: ['userInfo'],
    queryFn: getUser,
  })

  const { data: userWalletData, refetch: refetchWalletInfo } = useQuery({
    queryKey: ['userWalletInfo', userData?._id],
    queryFn: () => getUserWallet(userData!._id),
    enabled: !!userData,
  })

  return (
    <UserContext.Provider
      value={{
        user: userData || null,
        refetchUserInfo,
        wallet: userWalletData || null,
        refetchWalletInfo,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}

export const useUserContext = () => useContext(UserContext)
