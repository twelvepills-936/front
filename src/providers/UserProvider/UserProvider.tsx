import { FC, PropsWithChildren } from 'react'
import { useQuery } from '@tanstack/react-query'
import { initData as initDataSignal, useSignal } from '@telegram-apps/sdk-react'
import { checkUserRegistration, getUser } from '@/shared/api'

export const UserProvider: FC<PropsWithChildren> = (props) => {
  const { children } = props

  const userData = useSignal(initDataSignal.user)

  console.log(userData)

  useQuery({
    queryKey: ['registration'],
    queryFn: checkUserRegistration,
    enabled: !localStorage.getItem('isRegistered'),
  })

  useQuery({
    queryKey: ['userInfo'],
    queryFn: getUser,
    staleTime: 3000,
  })

  return children
}
