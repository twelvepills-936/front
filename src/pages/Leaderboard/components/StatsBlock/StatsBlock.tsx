import { FC } from 'react'
import s from './StatsBlock.module.scss'

type StatsBlockProps = {
  place: number
  xp: number
}

export const StatsBlock: FC<StatsBlockProps> = (props) => {
  const { place, xp } = props

  return (
    <div className={s.wrapper}>
      <div className={s.stats_item}>
        <h4 className={s.stats_item__value}>{place}</h4>
        <span className={s.stats_item__label}>Место</span>
      </div>

      <div className={s.stats_item}>
        <h4 className={s.stats_item__value}>{xp}</h4>
        <span className={s.stats_item__label}>Очков опыта</span>
      </div>
    </div>
  )
}
