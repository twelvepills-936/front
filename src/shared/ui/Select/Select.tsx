import { ChangeEvent, FC, useRef, useState } from 'react'
import UpDownArrow from '@/shared/assets/icons/up_down_arrow.svg'
import s from './Select.module.scss'

export type Option = {
  label: string
  value: string
}

type SelectProps = {
  options: Option[]
  value?: Option | null
  placeholder?: string
  onChange: (value: Option) => void
  className?: string
  variant?: 'default' | 'max-content'
}

export const Select: FC<SelectProps> = (props) => {
  const {
    onChange,
    placeholder = 'Select',
    options,
    value,
    className,
    variant = 'default',
  } = props

  const [selectedValue, setSelectedValue] = useState<string>(value?.value || '')

  const selectRef = useRef<HTMLSelectElement>(null)

  const handleSelectChange = (evt: ChangeEvent<HTMLSelectElement>) => {
    const { value } = evt.target

    onChange(options.find((item) => item.value === value) || options[0])
    setSelectedValue(value)
  }

  return (
    <div
      className={`${s.wrapper} ${className} ${variant === 'max-content' && s.max_content_wrapper}`}
    >
      <select
        ref={selectRef}
        className={s.select}
        onChange={handleSelectChange}
        value={selectedValue}
      >
        <option disabled value="">
          {placeholder}
        </option>
        {options.map((item) => (
          <option key={item.value} className={s.option} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
      <div
        className={s.select_arrows_icon}
        onClick={() => selectRef.current?.focus()}
      >
        <UpDownArrow />
      </div>
    </div>
  )
}
