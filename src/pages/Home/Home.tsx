import { FC, useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { retrieveLaunchParams, viewport } from '@telegram-apps/sdk-react'
import { useNavigate } from 'react-router-dom'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { getBrands } from '@/shared/api/brands'
import { AppRoutes } from '@/shared/constants/routes'
import { Container } from '@/shared/ui/Container/Container'
import {
  FiltersBlock,
  ProfileActions,
  ProfileBlock,
  StoriesBlock,
  projectTypeTabs,
  BrandCard,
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

  const { data: brands, isLoading: isBrandsLoading } = useQuery({
    queryKey: ['brands'],
    queryFn: () =>
      getBrands({
        platform: selectedPlatform || undefined,
      }),
  })

  useEffect(() => {
    if (startParam && !isStartParamNavigateDone) {
      const [type, value] = atob(startParam).split('|')

      if (type === 'projectId' || type === 'brandId') {
        updateStartParamNavigateDone(true)

        navigate(AppRoutes.Brand.replace(':id', value))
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
          {isBrandsLoading ? (
            <div style={{ textAlign: 'center', padding: '20px' }}>
              Загрузка...
            </div>
          ) : brands?.data?.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px' }}>
              Бренды не найдены
            </div>
          ) : (
            brands?.data?.map((brand) => (
              <BrandCard
                key={brand._id}
                description={brand.description}
                id={brand._id}
                image={brand.image}
                is_promoted={brand.promoted}
                is_saved={brand.is_saved}
                platforms={[brand.platform]}
                reward={0}
                title={brand.title}
              />
            ))
          )}
        </div>
      </Container>
    </div>
  )
}
