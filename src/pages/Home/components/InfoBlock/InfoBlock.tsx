import { FC } from 'react'
import { IInfoBlock } from '@/shared/models/InfoBlock'
import s from './InfoBlock.module.scss'

type IInfoBlockProps = {
  infoBlockData: IInfoBlock
}

export const InfoBlock: FC<IInfoBlockProps> = (props) => {
  const { infoBlockData } = props

  const { id, title, bg, subtitle, icon, onClick } = infoBlockData

  return (
    <div
      key={id}
      className={s.wrapper}
      onClick={onClick}
      style={{
        background: bg,
      }}
    >
      <p className={s.title}>{title}</p>
      <p className={s.subtitle}>{subtitle}</p>
      <img alt="block" src={icon} />
    </div>
  )
}
