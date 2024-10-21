import { FC } from 'react'
import s from './TabsToggle.module.scss'

type TabsProps = {
  activeTab: string
  onChange: (tab: string) => void
  className?: string
  tabs: string[]
}

export const TabsToggle: FC<TabsProps> = ({
  activeTab,
  onChange,
  className,
  tabs,
}) => {
  return (
    <div className={s.toggleWrapper}>
      <div className={`${s.toggleItem} ${className}`}>
        {tabs.map((tab) => (
          <button
            className={`${s.activeToggleBtn} ${activeTab === tab ? s.active : ''}`}
            onClick={() => onChange(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  )
}
