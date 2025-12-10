import { FC } from 'react'
import classNames from 'classnames'
import s from './ProjectSelect.module.scss'

type ProjectSelectProps = {
  avatar?: string
  projectName: string
  platform: string
  selected: boolean
  onClick?: () => void
  variant?: boolean
}

export const ProjectSelect: FC<ProjectSelectProps> = (props) => {
  const { avatar, projectName, selected, onClick, variant, platform } = props

  return (
    <div
      className={classNames(s.card, { [s.selected]: selected })}
      onClick={onClick}
    >
      {avatar && (
        <img alt={`${projectName} avatar`} className={s.avatar} src={avatar} />
      )}
      <div className={s.info}>
        <h3 className={s.projectName}>{projectName}</h3>
        <p className={s.projectType}>{platform}</p>
      </div>
      {variant && (
        <div
          className={classNames(s.statusIcon, { [s.selectedIcon]: selected })}
        >
          {selected && <span className={s.checkMark}>✔</span>}
        </div>
      )}
    </div>
  )
}
