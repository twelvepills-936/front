import { ChangeEvent, FC, useState } from 'react'
import UpDownArrow from '@/shared/assets/icons/up_down_arrow.svg'
import s from './FormSelect.module.scss'
import { FormField } from '../../shared/ui/FormField/FormField'

type Option = {
  label: string
  value: string
}

type SelectProps = {
  options: Option[]
  value?: string
  placeholder?: string
  onChange: (value: string) => void
  className?: string
  editorProps?: Omit<SelectProps, 'name' | 'onChange' | 'value' | 'placeholder'>
  name?: string
  label?: string
}

export const FormSelect: FC<SelectProps> = (props) => {
  const {
    onChange,
    placeholder = 'Select',
    options,
    value,
    name,
    label,
  } = props

  const [selectedValue, setSelectedValue] = useState<string>(value || '')

  const handleSelectChange = (evt: ChangeEvent<HTMLSelectElement>) => {
    const { value } = evt.target

    onChange(value)
    setSelectedValue(value)
  }

  return (
    <FormField
      action={
        <div className={s.wrapper}>
          <select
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
          <div className={s.select_arrows_icon}>
            <UpDownArrow />
          </div>
        </div>
      }
      label={label}
      name={name}
    />
  )
}
