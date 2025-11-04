import { FC } from 'react'
import { ActionItem } from './components/ActionItem/ActionItem'
import { useProfileActionsData } from './hooks/useProfileActionsData'
import s from './ProfileActions.module.scss'

export const ProfileActions: FC = () => {
  const infoBlockData = useProfileActionsData()

  return (
    <div className={s.wrapper}>
      {infoBlockData.default.map((item, idx) => (
        <ActionItem key={idx} {...item} />
      ))}
    </div>
  )
}
