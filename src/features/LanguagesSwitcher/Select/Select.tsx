import { FC } from 'react'
import classNames from 'classnames'
import s from './Select.module.scss'

interface IVariant {
  name: string
  label: string
}

export const Select: FC<{
  variants: IVariant[]
  onChange: (variant: IVariant) => void
  value?: string
  disabled?: boolean
}> = ({ variants, onChange, value, disabled }) => {
  return (
    <div className={classNames(s.select, { [s.disabled]: disabled })}>
      {variants.map((variant) => (
        <div
          key={variant.name}
          className={s.wrapper}
          onClick={() => onChange(variant)}
        >
          <p className={classNames({ [s.active]: value === variant.name })}>
            {variant.label}
          </p>
          {value === variant.name && <p>✓</p>}
        </div>
      ))}
    </div>
  )
}
