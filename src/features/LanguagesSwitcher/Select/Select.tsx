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
  const textColor = useSignal(themeParams.textColor)
  const backgroundColor = useSignal(themeParams.backgroundColor)

  return (
    <div
      className={classNames(s.select, { [s.disabled]: disabled })}
      style={{ borderColor: textColor }}
    >
      {variants.map((variant) => (
        <button
          className={classNames({ [s.active]: value === variant.name })}
          onClick={() => onChange(variant)}
          style={{
            color: value === variant.name ? backgroundColor : textColor,
            background: value === variant.name ? textColor : backgroundColor,
          }}
        >
          {variant.label}
        </button>
      ))}
    </div>
  )
}
