import { FC } from 'react'
import { initData, useSignal } from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { AppRoutes } from '@/shared/constants/routes'

import s from './Home.module.scss'

export const Home: FC = () => {
  const initDataRaw = useSignal(initData.raw)

  const initDataState = useSignal(initData.state)

  const navigte = useNavigate()

  const { t } = useTranslation([HOME_NAMESPACE])

  console.log(initDataRaw, initDataState)

  return (
    <div className={s.wrapper}>
      {t('homeTitle', { ns: HOME_NAMESPACE })} {initDataState?.user?.firstName}!
      <span onClick={() => navigte(AppRoutes.Referral)}>Referral</span>
    </div>
  )
}
