import { FC, useEffect, useState } from 'react'
import { retrieveLaunchParams, viewport } from '@telegram-apps/sdk-react'
import { useNavigate } from 'react-router-dom'
import { CampaignCard } from '@/pages/Home/components/CampaignCard/CampaignCard'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { AppRoutes } from '@/shared/constants/routes'
import { CAMPAIGNS_LIST } from '@/shared/mock/campaign'
import { Container } from '@/shared/ui/Container/Container'
import {
  FiltersBlock,
  ProfileActions,
  ProfileBlock,
  StoriesBlock,
  projectTypeTabs,
} from './components'
import s from './Home.module.scss'
import 'swiper/css'

export const Home: FC = () => {
  const navigate = useNavigate()

  const [activeProjectsType, setActiveProjectsType] = useState<string>(
    projectTypeTabs[0].value
  )

  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null)

  const { startParam } = retrieveLaunchParams()

  const { isStartParamNavigateDone, updateStartParamNavigateDone } =
    useUserContext()

  useEffect(() => {
    if (startParam && !isStartParamNavigateDone) {
      const [type, value] = atob(startParam).split('|')

      if (type === 'projectId') {
        updateStartParamNavigateDone(true)

        navigate(AppRoutes.Task.replace(':id', value))
      }
    }
  }, [
    isStartParamNavigateDone,
    navigate,
    startParam,
    updateStartParamNavigateDone,
  ])

  return (
    <div
      className={`${s.wrapper} ${viewport.isFullscreen() ? s.full_screen : ''}`}
    >
      <StoriesBlock />
      <Container>
        <div className={s.activity_block}>
          <ProfileBlock />

          <ProfileActions />
        </div>

        <FiltersBlock
          activePlatform={selectedPlatform}
          onPlatformChange={setSelectedPlatform}
          onProjectTypeChange={setActiveProjectsType}
          projectType={activeProjectsType}
        />
      </Container>

      <Container>
        <div className={s.projects_wrapper} style={{ paddingTop: 20 }}>
          {CAMPAIGNS_LIST.map((campaign) => (
            <CampaignCard key={campaign.id} {...campaign} />
          ))}
        </div>
      </Container>
    </div>
  )
}
