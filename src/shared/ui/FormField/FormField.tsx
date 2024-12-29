import { FC, ReactElement } from 'react'
import s from './FormField.module.scss'

type FormFieldProps = {
  name?: string
  label?: string
  action?: ReactElement
  className?: string
}

export const FormField: FC<FormFieldProps> = (props) => {
  const { label, action } = props

  return (
    <div className={s.wrapper_card}>
      <div className={s.info}>
        <div className={s.info_left}>
          <span>{label}</span>
        </div>
        <div className={s.info_right}>{action}</div>
      </div>
    </div>
  )
}
