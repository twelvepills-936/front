import { FC } from 'react'
import classNames from 'classnames'
import { motion } from 'framer-motion'
import s from './Tab.module.scss'
import { ITab } from './Tabs'

type TabProps = {
  tabData: ITab
  activeTab: ITab
  setActiveTab: (selectedTab: ITab) => void
}

export const Tab: FC<TabProps> = (props) => {
  const { tabData, activeTab, setActiveTab } = props

  const { label, value } = tabData

  const spring = {
    type: 'spring',
    stiffness: 800,
    damping: 80,
  }

  const handleClick = () => {
    if (activeTab.value !== value) {
      setActiveTab(tabData)
    }
  }

  return (
    <>
      <motion.div
        className={classNames(s.tab, { [s.active]: activeTab.value === value })}
        layout
        onClick={handleClick}
        transition={spring}
      >
        {label}
      </motion.div>
      <motion.div className={s.handle} layout transition={spring} />
    </>
  )
}
