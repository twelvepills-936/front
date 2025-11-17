import { FC } from 'react'
import { IChannel } from '@/shared/api/channels'
import { openLink } from '@/shared/utils/openLink'
import s from './ChannelCard.module.scss'

type ChannelCardProps = IChannel & {
  onRemove: () => void
}

export const ChannelCard: FC<ChannelCardProps> = (props) => {
  const { name, platform, url, onRemove } = props

  return (
    <div className={s.wrapper}>
      <div className={s.info_wrapper}>
        <h4 className={s.title} onClick={() => openLink(url)}>
          {name} ›
        </h4>
        <span className={s.platform_label}>{platform}</span>
      </div>
      <button className={s.remove_btn} onClick={onRemove}>
        Удалить
      </button>
    </div>
  )
}
