import { createContext, FC, PropsWithChildren, useContext } from 'react'
import { useQuery } from '@tanstack/react-query'
import { checkUserRegistration, getUser } from '@/shared/api'
import { IUser } from '@/shared/api/types'

type UserContextType = {
  user: IUser | null
  refetchUserInfo: () => void
}

const UserContext = createContext<UserContextType>({
  user: null,
  refetchUserInfo: () => {},
})

export const UserProvider: FC<PropsWithChildren> = (props) => {
  const { children } = props

  useQuery({
    queryKey: ['registration'],
    queryFn: checkUserRegistration,
    enabled: !localStorage.getItem('isRegistered'),
  })

  const { data: userData, refetch: refetchUserInfo } = useQuery({
    queryKey: ['userInfo'],
    queryFn: getUser,
  })

  return (
    <UserContext.Provider
      value={{
        user: userData || null,
        refetchUserInfo,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}

export const useUserContext = () => useContext(UserContext)
