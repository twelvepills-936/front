import { FC } from 'react'
import { openLink, openTelegramLink } from '@telegram-apps/sdk-react'
import { Button } from '@/shared/ui/Button/Button'
import s from './SocialItem.module.scss'

type SocialItemProps = {
  platform: string
  username: string
  url: string
}

export const SocialItem: FC<SocialItemProps> = (props) => {
  const { platform, username, url } = props

  const handleNavigateBtnClick = () => {
    if (url.includes('t.me')) {
      openTelegramLink('url')

      return
    }

    openLink(url)
  }

  return (
    <div className={s.wrapper}>
      <div className={s.info_wrapper}>
        <h5 className={s.title}>{username}</h5>
        <span className={s.label}>{platform}</span>
      </div>
      <Button className={s.url_btn} onClick={handleNavigateBtnClick}>
        Перейти
      </Button>
    </div>
  )
}
