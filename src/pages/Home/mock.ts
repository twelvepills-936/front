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
