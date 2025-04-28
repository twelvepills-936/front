import { useMemo } from 'react'
import { openTelegramLink } from '@telegram-apps/sdk'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { IUser, IWallet } from '@/shared/api/types'
// import TestImage from '@/shared/assets/images/stories/test.jpg'
import { faceBaseSupportLink } from '@/shared/constants'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { AppRoutes } from '@/shared/constants/routes'
import Arrow from '@images/arrowRight.png'
import Base from '@images/base.png'
import SelfEmployment0 from '@images/stories/selfemployment/0.jpg'
import SelfEmployment1 from '@images/stories/selfemployment/1.jpg'
import SelfEmployment2 from '@images/stories/selfemployment/2.jpg'
import SelfEmployment3 from '@images/stories/selfemployment/3.jpg'
import SelfEmployment4 from '@images/stories/selfemployment/4.jpg'
import SelfEmployment5 from '@images/stories/selfemployment/5.jpg'
import SelfEmployment6 from '@images/stories/selfemployment/6.jpg'

export const useStoriesData = () => {
  const { t } = useTranslation(HOME_NAMESPACE)

  return [
    {
      id: '1',
      text: t('firstStory', { ns: HOME_NAMESPACE }),
      bg: `url(${Base})`,
      stories: [
        {
          url: SelfEmployment0,
        },
        {
          url: SelfEmployment1,
        },
        {
          url: SelfEmployment2,
        },
        {
          url: SelfEmployment3,
        },
        {
          url: SelfEmployment4,
        },
        {
          url: SelfEmployment5,
        },
        {
          url: SelfEmployment6,
        },
      ],
    },
    // {
    //   id: '2',
    //   text: t('secondStory', { ns: HOME_NAMESPACE }),
    //   bg: `url(${Base})`,
    //   stories: [
    //     {
    //       url: TestImage,
    //       type: 'image',
    //       header: {
    //         heading: 'Another Story',
    //         subheading: 'Just now',
    //       },
    //       duration: 5000,
    //     },
    //   ],
    // },
  ]
}

export const useInfoBlockData = (
  userInfo: IUser | null,
  wallet: IWallet | null
) => {
  const { t } = useTranslation(HOME_NAMESPACE)

  const navigate = useNavigate()

  const defaultBlocks = [
    {
      id: '1',
      title: `${userInfo?.channels.length || 0} ${t('channels', { ns: HOME_NAMESPACE })}`,
      subtitle: t('connected', { ns: HOME_NAMESPACE }),
      bg: 'linear-gradient(135deg, #00E7F7 0%, #00C2F1 100%)',
      onClick: () => {
        navigate(AppRoutes.Profile)
      },
      icon: Arrow,
    },
    {
      id: '2',
      title: `${wallet?.balance || 0} ₽`,
      subtitle: t('earn', { ns: HOME_NAMESPACE }),
      bg: 'linear-gradient(135deg, #CE9FFC 0%, #7367F0 100%)',
      onClick: () => navigate(AppRoutes.Wallet),
      icon: Arrow,
    },
    {
      id: '3',
      title: `${userInfo?.referrals.length || 0} ${t('bloggers', { ns: HOME_NAMESPACE })}`,
      subtitle: t('invited', { ns: HOME_NAMESPACE }),
      bg: 'linear-gradient(135deg, #04CE9B 0%, #64E408 100%)',
      onClick: () => navigate(AppRoutes.Referral),
      icon: Arrow,
    },
  ]

  const small = [
    {
      id: '1',
      title: t('manager', { ns: HOME_NAMESPACE }),
      bg: 'linear-gradient(135deg, #FF6A28 0%, #FE2F57 100%)',
      onClick: () => {
        openTelegramLink(faceBaseSupportLink)
      },
      icon: Arrow,
    },
    {
      id: '2',
      title: t('settings', { ns: HOME_NAMESPACE }),
      bg: 'linear-gradient(135deg, #6C6C6C 0%, #404040 100%)',
      onClick: () => navigate(AppRoutes.Settings),
      icon: Arrow,
    },
  ]

  return {
    default: defaultBlocks,
    small,
  }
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
      { label: t('automobiles'), value: 'automobiles' },
      { label: t('gadgets'), value: 'gadgets' },
      { label: t('food_drinks'), value: 'food_drinks' },
      { label: t('health_medical'), value: 'health_medical' },
      { label: t('games'), value: 'games' },
      { label: t('cafes_restaurants'), value: 'cafes_restaurants' },
      { label: t('real_estate'), value: 'real_estate' },
      { label: t('education'), value: 'education' },
      { label: t('clothing_accessories'), value: 'clothing_accessories' },
      { label: t('travel'), value: 'travel' },
      { label: t('home_goods'), value: 'home_goods' },
      { label: t('finance'), value: 'finance' },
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
      { label: t('novosibirsk'), value: t('novosibirsk') },
      { label: t('kazan'), value: t('kazan') },
      { label: t('krasnoyarsk'), value: t('krasnoyarsk') },
      { label: t('nizhny_novgorod'), value: t('nizhny_novgorod') },
      { label: t('chelyabinsk'), value: t('chelyabinsk') },
      { label: t('ufa'), value: t('ufa') },
      { label: t('samara'), value: t('samara') },
      { label: t('rostov_na_donu'), value: t('rostov_na_donu') },
      { label: t('krasnodar'), value: t('krasnodar') },
      { label: t('omsk'), value: t('omsk') },
      { label: t('voronezh'), value: t('voronezh') },
      { label: t('perm'), value: t('perm') },
      { label: t('volgograd'), value: t('volgograd') },
    ],
    [t]
  )
}
