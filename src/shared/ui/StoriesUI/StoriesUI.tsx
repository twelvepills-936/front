import { FC } from 'react'
import { IStories } from '@/shared/models/Stories'
// import Arrow from '@images/icons/arrow.svg'
import s from './StoriesUI.module.scss'

type StoriesProps = {
  storiesData: IStories
}

export const StoriesUI: FC<StoriesProps> = (props) => {
  const { storiesData } = props

  const { id, text, bg } = storiesData

  const handleOnClick = () => {
    const url = 'https://basebot.webflow.io'
    window.open(url, '_blank')
  }

  return (
    <div key={id} className={s.emotion_wrapper} onClick={handleOnClick}>
      <div
        style={{
          background: bg,
          backgroundSize: 'cover',
        }}
        className={s.emotion_wrap}
      >
        <p className={s.emotion_text}>{text}</p>
        {/* <Arrow />
        <img alt="Emotion" src={icon} /> */}
      </div>
    </div>
  )
}
