import { FC } from 'react'
import { themeParams, useSignal } from '@telegram-apps/sdk-react'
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
          onClick={() => onChange(variant)}
          className={s.wrapper}
          key={variant.name}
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
