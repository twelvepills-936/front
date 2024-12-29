import { FC } from 'react'
import classNames from 'classnames'
import { motion } from 'framer-motion'
import s from './Tab.module.scss'
import { ITab } from './Tabs'

type TabProps = {
  tabData: ITab
  activeTab: string
  setActiveTab: (tabId: string) => void
}

export const Tab: FC<TabProps> = (props) => {
  const { tabData, activeTab, setActiveTab } = props

  const { id, name } = tabData

  const spring = {
    type: 'spring',
    stiffness: 800,
    damping: 80,
  }

  const handleClick = () => {
    if (activeTab !== id) {
      setActiveTab(id)
    }
  }

  return (
    <>
      <motion.div
        className={classNames(s.tab, { [s.active]: activeTab === id })}
        layout
        onClick={handleClick}
        transition={spring}
      >
        {name}
      </motion.div>
      <motion.div className={s.handle} layout transition={spring} />
    </>
  )
}
