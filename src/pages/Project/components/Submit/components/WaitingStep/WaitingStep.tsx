import { FC } from 'react'
import s from './WaitingStep.module.scss'

type WaitingStepProps = {
  message: string
}

export const WaitingStep: FC<WaitingStepProps> = (props) => {
  const { message } = props

  return (
    <div className={s.wrapper}>
      <div className={s.info_wrapper}>
        <span className={s.title}>Проверка ...</span>
        <span className={s.description}>{message}</span>
      </div>
      <button className={s.cancel_button}>Отменить</button>
    </div>
  )
}
