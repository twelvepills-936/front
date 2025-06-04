import { FC } from 'react'
import Arrow from '@/shared/assets/icons/item_arrow.svg'
import { IInfoBlock } from '@/shared/models/InfoBlock'
import s from './InfoBlock.module.scss'

type IInfoBlockProps = {
  infoBlockData: IInfoBlock
  type?: 'default' | 'small'
}

export const InfoBlock: FC<IInfoBlockProps> = (props) => {
  const { infoBlockData, type = 'default' } = props

  const { id, title, bg, subtitle, onClick } = infoBlockData

  return (
    <div
      key={id}
      className={`${s.wrapper} ${s[type]}`}
      onClick={onClick}
      style={{
        background: bg,
      }}
    >
      <p className={s.title}>{title}</p>
      {subtitle && <p className={s.subtitle}>{subtitle}</p>}
      {/* <img alt="arrow" src={Arrow} /> */}
      <Arrow />
    </div>
  )
}
