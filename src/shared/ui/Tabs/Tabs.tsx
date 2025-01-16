import { FC, useMemo } from 'react'
import classNames from 'classnames'
import { ITab } from '@/shared/ui/Tab/Tabs'
import s from './Tabs.module.scss'
import { Tab } from '../Tab/Tab'

type TabsProps = {
  tabsData: ITab[]
  activeTab: ITab
  setActiveTab: (tab: ITab) => void
  className?: string
}

export const Tabs: FC<TabsProps> = (props) => {
  const { tabsData, activeTab, setActiveTab, className } = props

  const isOn = useMemo(() => {
    return tabsData.findIndex((e) => e.value === activeTab.value) > 0
  }, [activeTab, tabsData])

  return (
    <div className={classNames(s.tabs_wrapper, className)} data-isOn={isOn}>
      {tabsData.map((item) => (
        <Tab
          key={item.value}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          tabData={item}
        />
      ))}
    </div>
  )
}
