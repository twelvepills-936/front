import React from 'react'
import s from './ToggleSwith.module.scss'

type ToggleSwitchProps = {
  className?: string
  value: boolean
  onChange: (value: boolean) => void
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = (props) => {
  const { className, value, onChange } = props

  const handleToggle = () => {
    onChange(!value)
  }

  return (
    <div className={`${s.toggleSwitch} ${className}`} onClick={handleToggle}>
      <div className={`${s.switch} ${value ? s.active : ''}`}>
        <div className={s.circle}></div>
      </div>
    </div>
  )
}

export default ToggleSwitch
