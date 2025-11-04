import { FC } from 'react'
import cx from 'classnames'
import s from './Tabs.module.scss'

type Tab = {
  label: string
  value: string
}

type TabsProps = {
  tabs: Tab[]
  activeTab: Tab
  onChange: (tab: Tab) => void
}

export const Tabs: FC<TabsProps> = (props) => {
  const { activeTab, tabs, onChange } = props

  return (
    <div className={s.wrapper}>
      {tabs.map((tab) => (
        <div
          className={cx(s.tab, {
            [s.active]: activeTab.value === tab.value,
          })}
          onClick={() => onChange(tab)}
        >
          {tab.label}
        </div>
      ))}
    </div>
  )
}
