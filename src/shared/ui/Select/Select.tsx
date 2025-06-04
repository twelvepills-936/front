import { ChangeEvent, FC, useEffect, useRef, useState } from 'react'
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
  const hiddenSpanRef = useRef<HTMLSpanElement>(null)

  const handleSelectChange = (evt: ChangeEvent<HTMLSelectElement>) => {
    const { value } = evt.target

    onChange(options.find((item) => item.value === value) || options[0])
    setSelectedValue(value)
  }

  // Обновляем ширину select'а на основе выбранного текста
  useEffect(() => {
    if (
      variant === 'max-content' &&
      selectRef.current &&
      hiddenSpanRef.current
    ) {
      const selectedOption = options.find(
        (item) => item.value === selectedValue
      )
      const displayText = selectedOption ? selectedOption.label : placeholder

      hiddenSpanRef.current.textContent = displayText
      const textWidth = hiddenSpanRef.current.offsetWidth

      // Добавляем небольшой отступ для иконки стрелки
      selectRef.current.style.width = `${Math.max(textWidth + 0, 80)}px`
    }
  }, [selectedValue, options, placeholder, variant])

  // Инициализация ширины при монтировании
  useEffect(() => {
    if (
      variant === 'max-content' &&
      selectRef.current &&
      hiddenSpanRef.current
    ) {
      const selectedOption =
        options.find((item) => item.value === selectedValue) ||
        options.find((item) => item.value === value?.value)
      const displayText = selectedOption ? selectedOption.label : placeholder

      hiddenSpanRef.current.textContent = displayText
      const textWidth = hiddenSpanRef.current.offsetWidth

      selectRef.current.style.width = `${Math.max(textWidth + 0, 80)}px`
    }
  }, [options, placeholder, variant, value])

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
      {/* Скрытый элемент для измерения ширины текста */}
      {variant === 'max-content' && (
        <span
          ref={hiddenSpanRef}
          aria-hidden="true"
          className={s.hidden_measure}
        />
      )}
    </div>
  )
}
