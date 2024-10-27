import BackButton from '@/shared/ui/BackButton/BackButton'
import { Channel } from './components/Channel/Channel'
import s from './Profile.module.scss'

export const Profile = () => {
  return (
    <div className={s.wrapper}>
      <BackButton />
      <div className={s.header}>Channels</div>
      <div className={s.channel_wrapper}>
        <Channel />
        <Channel />
        <Channel />
      </div>
    </div>
  )
}
