import { FC } from 'react'
import { initData, useSignal } from '@telegram-apps/sdk-react'
import { useNavigate } from 'react-router-dom'
import { AppRoutes } from '@/shared/constants/routes'

import s from './Home.module.scss'

export const Home: FC = () => {
  const initDataRaw = useSignal(initData.raw)
  const initDataState = useSignal(initData.state)
  const navigte = useNavigate()

  console.log(initDataRaw, initDataState)

  return (
    <div className={s.wrapper}>
      Hello, dear {initDataState?.user?.firstName}!
      <span onClick={() => navigte(AppRoutes.Referral)}>Referral</span>
    </div>
  )
}
