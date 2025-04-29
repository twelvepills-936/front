import { FC } from 'react'
import s from './RejectedStep.module.scss'
interface RejectedStepProps {
  message: string
}

export const RejectedStep: FC<RejectedStepProps> = (props) => {
  const { message } = props

  return (
    <div className={s.wrapper}>
      <div className={s.info_wrapper}>
        <h2 className={s.title}>Заявка отклонена</h2>
        <p className={s.description}>Причина: {message}</p>
      </div>
      <button className={s.try_again_button}>Try again</button>
    </div>
  )
}
