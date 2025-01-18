import { FC, useEffect, useRef, useState } from 'react'
import UpDownArrow from '@/shared/assets/icons/up_down_arrow.svg'
import s from './SortType.module.scss'

type SortTypeProps = {
  options: Array<{ label: string; value: string }>
  activeOption?: string
  onChange: (option: string) => void
  isOpen: boolean
  onToggle: () => void
  className?: string
}

export const SortType: FC<SortTypeProps> = ({
  options,
  activeOption,
  onChange,
  isOpen,
  onToggle,
  className,
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null)
  const [dropdownStyle, setDropdownStyle] = useState<{
    left?: string
    top?: string
  }>({})

  useEffect(() => {
    if (isOpen && dropdownRef.current) {
      const dropdownWidth = dropdownRef.current.offsetWidth
      const dropdownHeight = dropdownRef.current.offsetHeight
      const dropdownRect = dropdownRef.current.getBoundingClientRect()
      const dropdownLeft = dropdownRect.left
      const dropdownTop = dropdownRect.top

      const windowWidth = window.innerWidth
      const windowHeight = window.innerHeight
      const isOverflowY = dropdownTop + dropdownHeight > windowHeight

      if (dropdownLeft + dropdownWidth > windowWidth) {
        setDropdownStyle({ left: `-${dropdownWidth - 10}px` })
      } else {
        setDropdownStyle({ left: '100' })
      }

      if (isOverflowY) {
        setDropdownStyle((prev) => ({
          ...prev,
          top: `${-dropdownHeight - 10}px`,
        })) // Позиционируем дропдаун сверху
      } else {
        setDropdownStyle((prev) => ({ ...prev, top: '100%' })) // Позиционируем дропдаун снизу
      }
    }
  }, [isOpen])

  const handleSelect = (optionValue: string) => {
    onChange(optionValue)
    onToggle()
  }

  return (
    <div className={`${s.sortTypeWrapper} ${className}`}>
      <div className={s.sortTypeHeader} onClick={onToggle}>
        <span className={s.sortText}>{activeOption}</span>
        <span className={s.arrowIcon}>
          <UpDownArrow />
        </span>
      </div>

      {isOpen && (
        <div ref={dropdownRef} className={s.dropdown} style={dropdownStyle}>
          {options.map((option) => (
            <div
              key={option.value}
              className={`${s.option} ${activeOption === option.value ? s.active : ''}`}
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
