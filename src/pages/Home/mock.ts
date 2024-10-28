import Binance from '@/shared/assets/images/binance.png'
import Okx from '@/shared/assets/images/okx.png'
import TestIcon from '@/shared/assets/images/test-project-icon.png'
import LoveEmot from '@images/emotion.png'
import MadEmot from '@images/madEmot.png'
import StarEmot from '@images/starEmot.png'

export const STORIES_MOCK = [
  {
    id: '1',
    text: 'Top-5 base features',
    bg: '#04CE9B',
    icon: LoveEmot,
  },
  {
    id: '2',
    text: 'Earn 10% on Referrals',
    bg: '#CE9FFC',
    icon: MadEmot,
  },
  {
    id: '3',
    text: 'Match with Influerences',
    bg: '#FF6A28',
    icon: StarEmot,
  },
  {
    id: '4',
    text: 'Is it ads for advertisers?',
    bg: '#00E7F7',
    icon: LoveEmot,
  },
  {
    id: '4',
    text: 'Is it ads for advertisers?',
    bg: '#00E7F7',
    icon: LoveEmot,
  },
  {
    id: '4',
    text: 'Is it ads for advertisers?',
    bg: '#00E7F7',
    icon: LoveEmot,
  },
]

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
    isSaved: true,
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
    promoted: false,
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
