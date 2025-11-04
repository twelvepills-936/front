import { FC } from 'react'
import { openLink, openTelegramLink } from '@telegram-apps/sdk-react'
import { useNavigate } from 'react-router-dom'
import Arrow from '@/shared/assets/icons/item_arrow.svg'
import s from './ActionItem.module.scss'

type ActionItemProps = {
  value?: string
  title: string
  bg: string
  url: string
}

export const ActionItem: FC<ActionItemProps> = (props) => {
  const { title, bg, value, url } = props

  const navigate = useNavigate()

  const handleClick = () => {
    if (url.startsWith('https://')) {
      if (url.includes('t.me')) {
        openTelegramLink(url)
        return
      }

      openLink(url)
      return
    }

    navigate(url)
  }

  return (
    <div
      className={s.wrapper}
      onClick={handleClick}
      style={{
        background: bg,
      }}
    >
      {value && <p className={s.value}>{value}</p>}
      <h5 className={s.title}>{title}</h5>
      <Arrow />
    </div>
  )
}
