import { FC, useCallback, useState } from 'react'
import UpDownArrow from '@/shared/assets/icons/up_down_arrow.svg'
import s from './SortType.module.scss'

type SortTypeProps = {
  options: Array<{ label: string; value: string }>
  activeOption?: string
  onChange: (option: string) => void
  className?: string
}

export const SortType: FC<SortTypeProps> = ({
  options,
  activeOption,
  onChange,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false)

  const handleToggle = useCallback(() => {
    setIsOpen(!isOpen)
  }, [isOpen])

  const handleSelect = (optionValue: string) => {
    onChange(optionValue) // Передаем только значение (value)
    setIsOpen(false)
  }

  return (
    <div className={`${s.sortTypeWrapper} ${className}`}>
      <div className={s.sortTypeHeader} onClick={handleToggle}>
        <span className={s.sortText}>{activeOption}</span>
        <span className={s.arrowIcon}>
          <UpDownArrow />
        </span>
      </div>

      {isOpen && (
        <div className={s.dropdown}>
          {options.map((option) => (
            <div
              key={option.value} // Используем value как key
              className={`${s.option} ${activeOption === option.value ? s.active : ''}`} // Сравниваем value
              onClick={() => handleSelect(option.value)} // Передаем только value
            >
              {option.label} {/* Отображаем label */}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
