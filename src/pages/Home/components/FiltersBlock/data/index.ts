import { useTranslation } from 'react-i18next'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'

export const useProjectTypeTabs = () => {
  const { t } = useTranslation([HOME_NAMESPACE])

  return [
    {
      label: t('filters.projectTypeTabs.brands', { ns: HOME_NAMESPACE }),
      value: 'brands',
    },
    {
      label: t('filters.projectTypeTabs.favourite', { ns: HOME_NAMESPACE }),
      value: 'favourite',
    },
  ]
}

export const usePlatforms = () => {
  const { t } = useTranslation([HOME_NAMESPACE])

  return [
    {
      label: t('filters.platforms.telegram', { ns: HOME_NAMESPACE }),
      value: 'telegram',
    },
    {
      label: t('filters.platforms.vk', { ns: HOME_NAMESPACE }),
      value: 'vk',
    },
    {
      label: t('filters.platforms.tiktok', { ns: HOME_NAMESPACE }),
      value: 'tiktok',
    },
    {
      label: t('filters.platforms.youtube', { ns: HOME_NAMESPACE }),
      value: 'youtube',
    },
    {
      label: t('filters.platforms.instagram', { ns: HOME_NAMESPACE }),
      value: 'instagram',
    },
  ]
}

// Для обратной совместимости
export const projectTypeTabs = [
  {
    label: 'Brands',
    value: 'brands',
  },
  {
    label: 'Favourite',
    value: 'favourite',
  },
]

export const platforms = [
  {
    label: 'Telegram',
    value: 'telegram',
  },
  {
    label: 'VK',
    value: 'vk',
  },
  {
    label: 'TikTok',
    value: 'tiktok',
  },
  {
    label: 'YouTube',
    value: 'youtube',
  },
  {
    label: 'Instagram',
    value: 'instagram',
  },
]
