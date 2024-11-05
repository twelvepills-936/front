import { initData, useSignal } from '@telegram-apps/sdk-react'
import s from './User.module.scss'
export const User = () => {
  const userData = useSignal(initData.user)
  return (
    <div className={s.user}>
      <div className={s.user_info}>
        <div className={s.user_info_wrap}>
          <p className={s.user_info_wrap_name}>{userData?.firstName}</p>
          <p className={s.user_info_wrap_channel}>youtube.com/somelink</p>
        </div>
      </div>
    </div>
  )
}
