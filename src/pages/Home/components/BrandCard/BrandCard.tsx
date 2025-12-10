import { FC, useState, useEffect } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { retrieveLaunchParams } from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import EnergyIcon from '@/shared/assets/icons/energy.svg'
import NotSaved from '@/shared/assets/icons/not-saved.svg'
import Saved from '@/shared/assets/icons/saved.svg'
import Share from '@/shared/assets/icons/shared.svg'
import TestIcon from '@/shared/assets/images/test-project-icon.webp'
import { saveBrand, unsaveBrand } from '@/shared/api/brands'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { AppRoutes } from '@/shared/constants/routes'
import { useClipboard } from '@/shared/hooks/useClipboard'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { ICampaign } from '@/shared/models/campaign'
import s from './BrandCard.module.scss'

export const BrandCard: FC<ICampaign> = (props) => {
  const {
    description,
    title,
    reward,
    is_promoted,
    id,
    platforms,
    image,
    is_saved = false,
  } = props

  // Validate required props
  if (!id || !title) {
    console.error('BrandCard: Missing required props:', { id, title })
    return null
  }

  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { user } = useUserContext()

  const { t } = useTranslation(HOME_NAMESPACE)

  const { platform, initData } = retrieveLaunchParams()

  const { copyToClipboard } = useClipboard()
  
  // Get userId from initData or user context
  const userId = initData?.user?.id?.toString() || user?._id || user?.telegram_id?.toString()
  
  // Local state for saved status
  const [isSavedLocal, setIsSavedLocal] = useState(is_saved)

  // Update local state when prop changes
  useEffect(() => {
    setIsSavedLocal(is_saved)
  }, [is_saved])
  
  // Ensure platforms is an array
  const platformsArray = Array.isArray(platforms) ? platforms : (platforms ? [platforms] : [])

  // Mutations for saving/unsaving
  const { mutate: saveBrandMutation, isPending: isSaving } = useMutation({
    mutationFn: () => {
      console.log('BrandCard: Saving brand:', id, 'userId:', userId)
      if (!userId) {
        throw new Error('User ID is required')
      }
      return saveBrand(id.toString(), userId)
    },
    onSuccess: (data) => {
      console.log('BrandCard: Brand saved successfully:', data)
      setIsSavedLocal(true)
      
      // Save to localStorage
      const savedBrandsKey = 'saved_brands'
      const savedBrandsIds = JSON.parse(localStorage.getItem(savedBrandsKey) || '[]') as string[]
      if (!savedBrandsIds.includes(id.toString())) {
        savedBrandsIds.push(id.toString())
        localStorage.setItem(savedBrandsKey, JSON.stringify(savedBrandsIds))
      }
      
      // Update cache optimistically for all brands queries
      queryClient.setQueriesData({ queryKey: ['brands'] }, (oldData: any) => {
        if (!oldData) return oldData
        
        const updatedData = {
          ...oldData,
          data: oldData.data.map((brand: any) =>
            brand._id === id ? { ...brand, is_saved: true } : brand
          ),
        }
        console.log('BrandCard: Updated cache after save:', updatedData)
        return updatedData
      })
      
      // Don't refetch immediately - keep optimistic update
      // Data will refresh naturally when needed (navigation, tab switch, etc.)
    },
    onError: (error: any) => {
      // If brand is already saved, treat it as success
      const errorMessage = error?.response?.data?.error || error?.response?.data?.details || ''
      if (errorMessage.includes('already saved') || errorMessage.includes('Brand already saved')) {
        console.log('BrandCard: Brand already saved, treating as success')
        setIsSavedLocal(true)
        
        // Save to localStorage
        const savedBrandsKey = 'saved_brands'
        const savedBrandsIds = JSON.parse(localStorage.getItem(savedBrandsKey) || '[]') as string[]
        if (!savedBrandsIds.includes(id.toString())) {
          savedBrandsIds.push(id.toString())
          localStorage.setItem(savedBrandsKey, JSON.stringify(savedBrandsIds))
        }
        
        // Update cache optimistically for all brands queries
        queryClient.setQueriesData({ queryKey: ['brands'] }, (oldData: any) => {
          if (!oldData) return oldData
          
          const updatedData = {
            ...oldData,
            data: oldData.data.map((brand: any) =>
              brand._id === id ? { ...brand, is_saved: true } : brand
            ),
          }
          console.log('BrandCard: Updated cache after already saved:', updatedData)
          return updatedData
        })
        
        // Don't refetch immediately - keep optimistic update
        // Data will refresh naturally when needed (navigation, tab switch, etc.)
        return
      }
      
      console.error('BrandCard: Error saving brand:', error)
      setIsSavedLocal(false) // Revert on error
    },
  })

  const { mutate: unsaveBrandMutation, isPending: isUnsaving } = useMutation({
    mutationFn: () => {
      console.log('BrandCard: Unsaving brand:', id, 'userId:', userId)
      if (!userId) {
        throw new Error('User ID is required')
      }
      return unsaveBrand(id.toString(), userId)
    },
    onSuccess: (data) => {
      console.log('BrandCard: Brand unsaved successfully:', data)
      setIsSavedLocal(false)
      
      // Remove from localStorage
      const savedBrandsKey = 'saved_brands'
      const savedBrandsIds = JSON.parse(localStorage.getItem(savedBrandsKey) || '[]') as string[]
      const updatedSavedBrandsIds = savedBrandsIds.filter(brandId => brandId !== id.toString())
      localStorage.setItem(savedBrandsKey, JSON.stringify(updatedSavedBrandsIds))
      
      // Update cache optimistically for all brands queries
      queryClient.setQueriesData({ queryKey: ['brands'] }, (oldData: any) => {
        if (!oldData) return oldData
        
        const updatedData = {
          ...oldData,
          data: oldData.data.map((brand: any) =>
            brand._id === id ? { ...brand, is_saved: false } : brand
          ),
        }
        console.log('BrandCard: Updated cache after unsave:', updatedData)
        return updatedData
      })
      
      // Don't refetch immediately - keep optimistic update
      // Data will refresh naturally when needed (navigation, tab switch, etc.)
    },
    onError: (error: any) => {
      // If brand is already unsaved, treat it as success
      const errorMessage = error?.response?.data?.error || error?.response?.data?.details || ''
      if (errorMessage.includes('not saved') || errorMessage.includes('Brand not saved')) {
        console.log('BrandCard: Brand already unsaved, treating as success')
        setIsSavedLocal(false)
        
        // Remove from localStorage
        const savedBrandsKey = 'saved_brands'
        const savedBrandsIds = JSON.parse(localStorage.getItem(savedBrandsKey) || '[]') as string[]
        const updatedSavedBrandsIds = savedBrandsIds.filter(brandId => brandId !== id.toString())
        localStorage.setItem(savedBrandsKey, JSON.stringify(updatedSavedBrandsIds))
        
        // Update cache optimistically for all brands queries
        queryClient.setQueriesData({ queryKey: ['brands'] }, (oldData: any) => {
          if (!oldData) return oldData
          
          const updatedData = {
            ...oldData,
            data: oldData.data.map((brand: any) =>
              brand._id === id ? { ...brand, is_saved: false } : brand
            ),
          }
          console.log('BrandCard: Updated cache after already unsaved:', updatedData)
          return updatedData
        })
        
        // Don't refetch immediately - keep optimistic update
        // Data will refresh naturally when needed (navigation, tab switch, etc.)
        return
      }
      
      console.error('BrandCard: Error unsaving brand:', error)
      setIsSavedLocal(true) // Revert on error
    },
  })

  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    
    console.log('BrandCard: handleSaveClick called', {
      id,
      isSavedLocal,
      isSaving,
      isUnsaving,
    })
    
    if (isSaving || isUnsaving) {
      console.log('BrandCard: Already processing, skipping')
      return // Prevent multiple clicks
    }

    if (isSavedLocal) {
      console.log('BrandCard: Calling unsaveBrandMutation')
      unsaveBrandMutation()
    } else {
      console.log('BrandCard: Calling saveBrandMutation')
      saveBrandMutation()
    }
  }

  const handleShareClick = () => {
    const isMobile = platform === 'ios' || platform === 'android'

    const decodedShareCode = btoa(`brandId|${id}`)

    const referralLink =
      import.meta.env.VITE_TG_APP_LINK + `?startapp=${decodedShareCode}`

    if (isMobile && navigator?.share) {
      navigator.share({
        title: t('share.shareTitle'),
        url: referralLink,
      })

      return
    }

    copyToClipboard(referralLink, () =>
      alert(t('share.linkCopied'))
    )
  }

  return (
    <div
      className={s.wrapper}
      onClick={() => navigate(AppRoutes.Brand.replace(':id', id.toString()))}
    >
      <div className={s.header}>
        <div className={s.left_block}>
          <span className={s.title}>{title}</span>
          <div className={s.description}>{description}</div>
        </div>
        <div className={s.icon}>
          <img
            alt="icon"
            height={48}
            onError={(e) => {
              e.currentTarget.src = TestIcon
            }}
            src={image || TestIcon}
            style={{ objectFit: 'contain' }}
            width={48}
          />
        </div>
      </div>

      <div className={s.info_block}>
        {is_promoted && (
          <div className={s.achievement}>
            <EnergyIcon /> {t('top_promoted')}
          </div>
        )}
        {platformsArray.map((platform) => (
          <div key={platform} className={s.info_item}>
            {platform}
          </div>
        ))}
      </div>
      <div className={s.footer_block}>
        <span className={s.price}>{reward} ₽</span>
        <div className={s.saved}>
          <div
            onClick={(e) => {
              e.stopPropagation()

              handleShareClick()
            }}
          >
            <Share />
          </div>
          <div
            onClick={handleSaveClick}
            style={{ 
              cursor: isSaving || isUnsaving ? 'wait' : 'pointer',
              opacity: isSaving || isUnsaving ? 0.6 : 1,
            }}
          >
            {isSavedLocal ? <Saved /> : <NotSaved />}
          </div>
        </div>
      </div>
    </div>
  )
}
