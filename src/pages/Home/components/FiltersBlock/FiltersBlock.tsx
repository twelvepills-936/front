import { FC } from 'react'
import { usePlatforms, useProjectTypeTabs } from './data'
import s from './FiltersBlock.module.scss'

type FiltersBlockProps = {
  projectType: string
  activePlatform: string | null
  onProjectTypeChange: (projectType: string) => void
  onPlatformChange: (platform: string | null) => void
}

export const FiltersBlock: FC<FiltersBlockProps> = (props) => {
  const { projectType, activePlatform, onProjectTypeChange, onPlatformChange } =
    props

  const projectTypeTabs = useProjectTypeTabs()
  const platforms = usePlatforms()

  return (
    <div className={s.wrapper}>
      <div className={s.tabs_wrapper}>
        {projectTypeTabs.map((tab) => (
          <div
            key={tab.value}
            className={`${s.project_tab} ${projectType === tab.value ? s.active : s.inactive}`}
            onClick={() => onProjectTypeChange(tab.value)}
          >
            <p>{tab.label}</p>
          </div>
        ))}
      </div>

      <div className={s.platforms_wrapper}>
        {platforms.map((platform) => (
          <div
            key={platform.value}
            className={`${s.platform_tab} ${platform.value === activePlatform ? s.active : s.inactive}`}
            onClick={() => {
              onPlatformChange(
                platform.value !== activePlatform ? platform.value : null
              )
            }}
          >
            {platform.label}
          </div>
        ))}
      </div>
    </div>
  )
}
