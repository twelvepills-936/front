import { FC } from 'react'
import s from './User.module.scss'

type UserProps = {
  name: string
  link: string
}

export const User: FC<UserProps> = (props) => {
  const { name, link } = props

  return (
    <div className={s.user}>
      <div className={s.user_info}>
        <div className={s.user_info_wrap}>
          <p className={s.user_info_wrap_name}>{name}</p>
          <p className={s.user_info_wrap_channel}>{link}</p>
        </div>
      </div>
    </div>
  )
}
