import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { IUser, IWallet } from '@/shared/api/types'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { AppRoutes } from '@/shared/constants/routes'
import Arrow from '@images/arrowRight.png'
// import LoveEmot from '@images/emotion.png'
import Base from '@images/base.png'
// import MadEmot from '@images/madEmot.png'
// import StarEmot from '@images/starEmot.png'
import Three from '@images/three.png'

export const STORIES_MOCK = () => {
  // const { t } = useTranslation(HOME_NAMESPACE)

  return [
    {
      id: '1',
      icon: '',
      bg: `url(${Base})`,
    },
    // {
    //   id: '1',
    //   text: t('firstStory', { ns: HOME_NAMESPACE }),
    //   bg: 'linear-gradient(135deg, #04CE9B 0%, #64E408 100%)',
    //   icon: LoveEmot,
    // },
    // {
    //   id: '2',
    //   text: t('twoStory', { ns: HOME_NAMESPACE }),
    //   bg: 'linear-gradient(135deg, #CE9FFC 0%, #7367F0 100%)',
    //   icon: MadEmot,
    // },
    // {
    //   id: '3',
    //   text: t('threeStory', { ns: HOME_NAMESPACE }),
    //   bg: 'linear-gradient(135deg, #FF6A28 0%, #FE2F57 100%)',
    //   icon: StarEmot,
    // },
    // {
    //   id: '4',
    //   text: t('fourStory', { ns: HOME_NAMESPACE }),
    //   bg: 'linear-gradient(135deg, #00E7F7 0%, #00C2F1 100%)',
    //   icon: LoveEmot,
    // },
  ]
}

export const INFO_BLOCK_MOCK = (
  userInfo: IUser | null,
  wallet: IWallet | null
) => {
  const { t } = useTranslation(HOME_NAMESPACE)

  const navigate = useNavigate()

  return [
    {
      id: '1',
      title: `${userInfo?.referrals.length || 0} ${t('bloggers', { ns: HOME_NAMESPACE })}`,
      subtitle: t('invited', { ns: HOME_NAMESPACE }),
      bg: 'linear-gradient(135deg, #04CE9B 0%, #64E408 100%)',
      onClick: () => navigate(AppRoutes.Referral),
      icon: Three,
    },
    {
      id: '2',
      title: `${wallet?.balance || 0} ₽`,
      subtitle: t('earn', { ns: HOME_NAMESPACE }),
      bg: 'linear-gradient(135deg, #CE9FFC 0%, #7367F0 100%)',
      onClick: () => navigate(AppRoutes.Wallet),
      icon: Three,
    },
    {
      id: '3',
      title: t('salesDepartment', { ns: HOME_NAMESPACE }),
      subtitle: t('forBusiness', { ns: HOME_NAMESPACE }),
      bg: 'linear-gradient(135deg, #00E7F7 0%, #00C2F1 100%)',
      onClick: () => {
        window.open('https://t.me/facebasesupport', '_blank')
      },
      icon: Arrow,
    },
    {
      id: '4',
      title: t('manager', { ns: HOME_NAMESPACE }),
      subtitle: t('forBloggers', { ns: HOME_NAMESPACE }),
      bg: 'linear-gradient(135deg, #FF6A28 0%, #FE2F57 100%)',
      onClick: () => {
        window.open('https://t.me/facebasesupport', '_blank')
      },
      icon: Arrow,
    },
  ]
}

export const locationOptions = [
  { label: 'Dubai', value: 'Dubai' },
  { label: 'Moscow', value: 'Moscow' },
  { label: 'Sankt-Peterburg', value: 'Sankt-Peterburg' },
]

export const platformOptions = [
  { label: 'Telegram', value: 'Telegram' },
  { label: 'Instagram', value: 'Instagram' },
  // { label: 'Facebook', value: 'Facebook' },
  // { label: 'TikTok', value: 'TikTok' },
  // { label: 'Twitch', value: 'Twitch' },
  // { label: 'ВКонтакте', value: 'Vkontakte' },
  // { label: 'Rutube', value: 'Rutube' },
  { label: 'YouTube', value: 'YouTube' },
  { label: 'X', value: 'X' },
  // { label: 'Dzen', value: 'Dzen' },
  // { label: 'LinkedIn', value: 'LinkedIn' },
]

export const useSortOptions = () => {
  const { t } = useTranslation(HOME_NAMESPACE)

  return useMemo(
    () => [
      {
        label: t('sort_by_date_asc', { ns: HOME_NAMESPACE }),
        value: 'createdAt_asc',
      },
      {
        label: t('sort_by_date_desc', { ns: HOME_NAMESPACE }),
        value: 'createdAt_desc',
      },
      // {
      //   label: t('sort_by_popularity', { ns: HOME_NAMESPACE }),
      //   value: t('sort_by_popularity', { ns: HOME_NAMESPACE }),
      // },
      // {
      //   label: t('sort_by_alphabet', { ns: HOME_NAMESPACE }),
      //   value: t('sort_by_alphabet', { ns: HOME_NAMESPACE }),
      // },
      {
        label: t('sort_by_reward_asc', { ns: HOME_NAMESPACE }),
        value: 'reward_asc',
      },
      {
        label: t('sort_by_reward_desc', { ns: HOME_NAMESPACE }),
        value: 'reward_desc',
      },
      // {
      //   label: t('sort_by_rating', { ns: HOME_NAMESPACE }),
      //   value: t('sort_by_rating', { ns: HOME_NAMESPACE }),
      // },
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
      { label: t('international'), value: t('international') },
      { label: t('moscow'), value: t('moscow') },
      { label: t('sankt_peterburg'), value: t('sankt_peterburg') },
      { label: t('ekaterinburg'), value: t('ekaterinburg') },
      { label: t('krasnodar'), value: t('krasnodar') },
      { label: t('novosibirsk'), value: t('novosibirsk') },
    ],
    [t]
  )
}
