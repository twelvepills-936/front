import { FC, useEffect, useState } from 'react'
import { retrieveLaunchParams, viewport } from '@telegram-apps/sdk-react'
import { useNavigate } from 'react-router-dom'
import { CampaignCard } from '@/pages/Home/components/CampaignCard/CampaignCard'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { getBrands, IBrand } from '@/shared/api/brands/queries'
import { AppRoutes } from '@/shared/constants/routes'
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
  const [brands, setBrands] = useState<IBrand[]>([])
  const [loading, setLoading] = useState(true)

  const { startParam } = retrieveLaunchParams()

  const { isStartParamNavigateDone, updateStartParamNavigateDone } =
    useUserContext()

  // Загрузка брендов
  useEffect(() => {
    loadBrands()
  }, [selectedPlatform])

  const loadBrands = async () => {
    try {
      setLoading(true)
      const response = await getBrands({
        platform: selectedPlatform || undefined,
      })
      setBrands(response.data)
    } catch (error) {
      console.error('Error loading brands:', error)
    } finally {
      setLoading(false)
    }
  }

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
          {loading ? (
            <div style={{ textAlign: 'center', padding: '20px' }}>
              Загрузка...
            </div>
          ) : brands.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px' }}>
              Бренды не найдены
            </div>
          ) : (
            brands.map((brand) => (
              <CampaignCard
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
