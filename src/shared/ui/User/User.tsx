import { initData, useSignal } from '@telegram-apps/sdk-react'
import Avatar from '@images/user.png'
import s from './User.module.scss'
export const User = () => {
  const userData = useSignal(initData.user)
  return (
    <div className={s.user}>
      <div className={s.user_info}>
        <img
          alt="User"
          src={
            userData?.photoUrl
              ? `data:image/jpeg;base64,${userData.photoUrl}`
              : Avatar
          }
        />
        <div className={s.user_info_wrap}>
          <p className={s.user_info_wrap_name}>{userData?.firstName}</p>
          <p className={s.user_info_wrap_channel}>TG</p>
        </div>
      </div>
    </div>
  )
}
