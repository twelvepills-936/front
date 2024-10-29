import { initData, useSignal } from '@telegram-apps/sdk-react'
import FaceBaseIcon from '@/shared/assets/icons/face-base-icon.svg'
import s from './User.module.scss'
export const User = () => {
  const userData = useSignal(initData.user)
  return (
    <div className={s.user}>
      <div className={s.user_info}>
        {userData?.photoUrl ? (
          <img
            alt="User"
            src={
              userData?.photoUrl &&
              `data:image/jpeg;base64,${userData.photoUrl}`
            }
          />
        ) : (
          <div className={s.default_avatar}>
            <FaceBaseIcon />
          </div>
        )}

        <div className={s.user_info_wrap}>
          <p className={s.user_info_wrap_name}>{userData?.firstName}</p>
          <p className={s.user_info_wrap_channel}>TG</p>
        </div>
      </div>
    </div>
  )
}
