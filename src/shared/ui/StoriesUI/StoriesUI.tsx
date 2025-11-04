import { FC } from 'react'
import s from './StoriesUI.module.scss'
import { UIStoryBlock } from './types'
// import Arrow from '@images/icons/arrow.svg'

type StoriesProps = {
  storiesData: UIStoryBlock
  onClick?: () => void
}

export const StoriesUI: FC<StoriesProps> = (props) => {
  const { storiesData, onClick } = props

  const { id, bg } = storiesData

  return (
    <div key={id} className={s.emotion_wrapper} onClick={onClick}>
      <div
        className={s.emotion_wrap}
        style={{
          background: bg,
          backgroundSize: 'cover',
        }}
      >
        {/* <p className={s.emotion_text}>{text}</p> */}
        {/* <Arrow />
          <img alt="Emotion" src={icon} /> */}
      </div>
    </div>
  )
}
