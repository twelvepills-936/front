import { FC, useCallback, useState } from 'react'
import UpDownArrow from '@/shared/assets/icons/up_down_arrow.svg'
import s from './SortType.module.scss'

type SortTypeProps = {
  options: string[]
  activeOption?: string
  onChange: (option: string) => void
  className?: string
}

export const SortType: FC<SortTypeProps> = ({
  options,
  activeOption = 'Sort',
  onChange,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false)

  const handleToggle = useCallback(() => {
    setIsOpen(!isOpen)
  }, [isOpen])

  const handleSelect = (option: string) => {
    onChange(option)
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
              key={option}
              className={`${s.option} ${activeOption === option ? s.active : ''}`}
              onClick={() => handleSelect(option)}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
