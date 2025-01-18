import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import Binance from '@/shared/assets/images/binance.png'
import Okx from '@/shared/assets/images/okx.png'
import TestIcon from '@/shared/assets/images/test-project-icon.png'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import LoveEmot from '@images/emotion.png'
import MadEmot from '@images/madEmot.png'
import StarEmot from '@images/starEmot.png'

export const STORIES_MOCK = () => {
  const { t } = useTranslation(HOME_NAMESPACE)

  return [
    {
      id: '1',
      text: t('firstStory', { ns: HOME_NAMESPACE }),
      bg: 'linear-gradient(135deg, #04CE9B 0%, #64E408 100%)',
      icon: LoveEmot,
    },
    {
      id: '2',
      text: t('twoStory', { ns: HOME_NAMESPACE }),
      bg: 'linear-gradient(135deg, #CE9FFC 0%, #7367F0 100%)',
      icon: MadEmot,
    },
    {
      id: '3',
      text: t('threeStory', { ns: HOME_NAMESPACE }),
      bg: 'linear-gradient(135deg, #FF6A28 0%, #FE2F57 100%)',
      icon: StarEmot,
    },
    {
      id: '4',
      text: t('fourStory', { ns: HOME_NAMESPACE }),
      bg: 'linear-gradient(135deg, #00E7F7 0%, #00C2F1 100%)',
      icon: LoveEmot,
    },
  ]
}

export const PROJECT_MOCK = [
  {
    isSaved: true,
    promoted: true,
    verified: true,
    icon: TestIcon,
    name: 'Webflow Challenge',
    description:
      'Bonus reward challenge in which an affiliate has 30 days to create a post about using a cloneable to get started on their website building',
    price: 20,
    date: '01.01.24',
    views: 500,
  },
  {
    isSaved: false,
    promoted: false,
    verified: true,
    icon: Binance,
    name: 'Binance P2P Release',
    description:
      'Bonus reward challenge in which an affiliate has 30 days to create a post about new update for P2P Exchange experience',
    price: 10,
    date: '01.01.24',
    views: 500,
  },
  {
    isSaved: false,
    promoted: true,
    verified: false,
    icon: Okx,
    name: 'OKX P2P Update Release',
    description:
      'Bonus reward challenge in which an affiliate has 30 days to create a post about new update for P2P Exchange experience',
    price: 15,
    date: '01.01.24',
    views: 500,
  },
]

export const locationOptions = [
  { label: 'Dubai', value: 'Dubai' },
  { label: 'Moscow', value: 'Moscow' },
  { label: 'Sankt-Peterburg', value: 'Sankt-Peterburg' },
]

export const platformOptions = [
  { label: 'Telegram', value: 'Telegram' },
  { label: 'Instagram', value: 'Instagram' },
  { label: 'Facebook', value: 'Facebook' },
  { label: 'TikTok', value: 'TikTok' },
  { label: 'Twitch', value: 'Twitch' },
  { label: 'ВКонтакте', value: 'Vkontakte' },
  { label: 'Rutube', value: 'Rutube' },
  { label: 'X', value: 'X' },
  { label: 'YouTube', value: 'YouTube' },
  { label: 'Dzen', value: 'Dzen' },
  { label: 'LinkedIn', value: 'LinkedIn' },
]

export const useSortOptions = () => {
  const { t } = useTranslation(HOME_NAMESPACE)

  return useMemo(
    () => [
      {
        label: t('sort_by_date', { ns: HOME_NAMESPACE }),
        value: t('sort_by_date', { ns: HOME_NAMESPACE }),
      },
      {
        label: t('sort_by_popularity', { ns: HOME_NAMESPACE }),
        value: t('sort_by_popularity', { ns: HOME_NAMESPACE }),
      },
      {
        label: t('sort_by_alphabet', { ns: HOME_NAMESPACE }),
        value: t('sort_by_alphabet', { ns: HOME_NAMESPACE }),
      },
      {
        label: t('sort_by_price', { ns: HOME_NAMESPACE }),
        value: t('sort_by_price', { ns: HOME_NAMESPACE }),
      },
      {
        label: t('sort_by_rating', { ns: HOME_NAMESPACE }),
        value: t('sort_by_rating', { ns: HOME_NAMESPACE }),
      },
    ],
    [t]
  )
}

export const useOptionsInterest = () => {
  const { t } = useTranslation(HOME_NAMESPACE)

  return useMemo(
    () => [
      { label: t('automobiles'), value: t('automobiles') },
      { label: t('business_marketing'), value: t('business_marketing') },
      { label: t('design'), value: t('design') },
      { label: t('spiritual_practices'), value: t('spiritual_practices') },
      { label: t('animals'), value: t('animals') },
      { label: t('health_medical'), value: t('health_medical') },
      { label: t('games'), value: t('games') },
      { label: t('cafes_restaurants'), value: t('cafes_restaurants') },
      { label: t('beauty_fashion'), value: t('beauty_fashion') },
      { label: t('cooking'), value: t('cooking') },
      {
        label: t('motivation_self_development'),
        value: t('motivation_self_development'),
      },
      { label: t('science_technology'), value: t('science_technology') },
      { label: t('real_estate'), value: t('real_estate') },
      { label: t('education'), value: t('education') },
      { label: t('travel'), value: t('travel') },
      { label: t('psychology'), value: t('psychology') },
      { label: t('jobs_vacancies'), value: t('jobs_vacancies') },
      { label: t('handicrafts'), value: t('handicrafts') },
      { label: t('discounts_promotions'), value: t('discounts_promotions') },
      { label: t('family_children'), value: t('family_children') },
      { label: t('sports'), value: t('sports') },
      { label: t('construction_repair'), value: t('construction_repair') },
      { label: t('foreign_languages'), value: t('foreign_languages') },
      { label: t('creativity'), value: t('creativity') },
      { label: t('fitness'), value: t('fitness') },
      { label: t('finance_investments'), value: t('finance_investments') },
      { label: t('jurisprudence'), value: t('jurisprudence') },
      { label: t('it'), value: t('it') },
      { label: t('18_plus'), value: t('18_plus') },
    ],
    [t]
  )
}

export const useOptionsLocation = () => {
  const { t } = useTranslation(HOME_NAMESPACE)

  return useMemo(
    () => [
      { label: t('dubai'), value: t('dubai') },
      { label: t('moscow'), value: t('moscow') },
      { label: t('sankt_peterburg'), value: t('sankt_peterburg') },
    ],
    [t]
  )
}
