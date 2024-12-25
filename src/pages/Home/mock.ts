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
      { label: t('sort_by_date', { ns: HOME_NAMESPACE }), value: 'date' },
      {
        label: t('sort_by_popularity', { ns: HOME_NAMESPACE }),
        value: 'popularity',
      },
      {
        label: t('sort_by_alphabet', { ns: HOME_NAMESPACE }),
        value: 'alphabet',
      },
      { label: t('sort_by_price', { ns: HOME_NAMESPACE }), value: 'price' },
      { label: t('sort_by_rating', { ns: HOME_NAMESPACE }), value: 'rating' },
    ],
    [t]
  )
}

export const useOptionsInterest = () => {
  const { t } = useTranslation(HOME_NAMESPACE)

  return useMemo(
    () => [
      { label: t('automobiles'), value: 'Автомобили' },
      { label: t('business_marketing'), value: 'Бизнес и маркетинг' },
      { label: t('design'), value: 'Дизайн' },
      { label: t('spiritual_practices'), value: 'Духовные практики' },
      { label: t('animals'), value: 'Животные' },
      { label: t('health_medical'), value: 'Здоровье и медицина' },
      { label: t('games'), value: 'Игры' },
      { label: t('cafes_restaurants'), value: 'Кафе и рестораны' },
      { label: t('beauty_fashion'), value: 'Красота и мода' },
      { label: t('cooking'), value: 'Кулинария' },
      {
        label: t('motivation_self_development'),
        value: 'Мотивация и саморазвитие',
      },
      { label: t('science_technology'), value: 'Наука и технологии' },
      { label: t('real_estate'), value: 'Недвижимость' },
      { label: t('education'), value: 'Образование' },
      { label: t('travel'), value: 'Путешествия' },
      { label: t('psychology'), value: 'Психология' },
      { label: t('jobs_vacancies'), value: 'Работа и вакансии' },
      { label: t('handicrafts'), value: 'Рукоделие' },
      { label: t('discounts_promotions'), value: 'Скидки и акции' },
      { label: t('family_children'), value: 'Семья и дети' },
      { label: t('sports'), value: 'Спорт' },
      { label: t('construction_repair'), value: 'Строительство и ремонт' },
      { label: t('foreign_languages'), value: 'Иностранные языки' },
      { label: t('creativity'), value: 'Творчество' },
      { label: t('fitness'), value: 'Фитнес' },
      { label: t('finance_investments'), value: 'Финансы и инвестиции' },
      { label: t('jurisprudence'), value: 'Юриспруденция' },
      { label: t('it'), value: 'IT' },
      { label: t('18_plus'), value: '18+' },
    ],
    [t]
  )
}

export const useOptionsLocation = () => {
  const { t } = useTranslation(HOME_NAMESPACE)

  return useMemo(
    () => [
      { label: t('dubai'), value: 'Dubai' },
      { label: t('moscow'), value: 'Moscow' },
      { label: t('sankt_peterburg'), value: 'Sankt-Peterburg' },
    ],
    [t]
  )
}
