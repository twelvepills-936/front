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

  const { data: brandsResponse, isLoading: isBrandsLoading, error: brandsError } = useQuery({
    // Don't include activeProjectsType in queryKey to prevent refetching when switching tabs
    // Filtering is done client-side, so we don't need separate queries
    queryKey: ['brands', selectedPlatform],
    queryFn: () =>
      getBrands({
        platform: selectedPlatform || undefined,
        // Include all brands when viewing favourites to show saved brands even without active tasks
        // This allows users to save any brand, even if it doesn't have active tasks
        includeAll: true, // Always include all brands to show saved ones
      }),
    retry: (failureCount, error: any) => {
      // Don't retry on network errors - server is likely not running
      if (error?.code === 'ERR_NETWORK' || error?.message?.includes('Network Error')) {
        return false
      }
      // Retry other errors up to 3 times
      return failureCount < 3
    },
  })

  // getBrands already returns { data: IBrand[] }, so use it directly
  const brandsRaw = brandsResponse

  // Helper function to normalize platform names for comparison (case-insensitive)
  const normalizePlatform = (platform: string): string => {
    return platform.toLowerCase().trim()
  }

  // Filter brands based on activeProjectsType and selectedPlatform
  const brands = brandsRaw ? {
    data: brandsRaw.data
      // Filter by project type (favourite or all)
      .filter(brand => {
        if (activeProjectsType === 'favourite') {
          return brand.is_saved === true
        }
        return true
      })
      // Filter by platform (case-insensitive comparison)
      .filter(brand => {
        if (!selectedPlatform) {
          return true // No platform filter selected, show all
        }
        // Normalize both values for case-insensitive comparison
        const brandPlatform = normalizePlatform(brand.platform)
        const selectedPlatformNormalized = normalizePlatform(selectedPlatform)
        return brandPlatform === selectedPlatformNormalized
      })
  } : undefined



  useEffect(() => {
    if (startParam && !isStartParamNavigateDone) {
      try {
        const decoded = atob(startParam)
        const [type, value] = decoded.split('|')

        if (type === 'projectId' || type === 'brandId') {
          updateStartParamNavigateDone(true)
          navigate(AppRoutes.Brand.replace(':id', value))
        } else if (type === 'referralId') {
          // Referral link - registration will be handled by backend via startParam
          // Just mark as processed to avoid re-processing
          updateStartParamNavigateDone(true)
          // Backend should handle referral registration via checkUserRegistration API
        }
      } catch (error) {
        // If decoding fails, might be old format or invalid - just mark as done
        console.warn('Failed to decode startParam:', error)
        updateStartParamNavigateDone(true)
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
          ) : brandsError ? (
            <div style={{ textAlign: 'center', padding: '20px' }}>
              <div style={{ color: '#ff4444', marginBottom: '10px', fontSize: '16px', fontWeight: 'bold' }}>
                ⚠️ Ошибка загрузки брендов
              </div>
              <div style={{ color: '#666', fontSize: '14px' }}>
                {brandsError && (brandsError as any)?.code === 'ERR_NETWORK' ? (
                  <>
                    API сервер недоступен.
                    <br />
                    <small style={{ fontSize: '12px', marginTop: '8px', display: 'block' }}>
                      Убедитесь, что сервер запущен на{' '}
                      {import.meta.env.VITE_API_URL || 'http://localhost:5001'}
                    </small>
                  </>
                ) : (
                  <>
                    {(brandsError as any)?.response?.data?.message ||
                      (brandsError as any)?.message ||
                      'Неизвестная ошибка'}
                  </>
                )}
              </div>
            </div>
          ) : !brands || brands?.data?.length === 0 ? (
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
