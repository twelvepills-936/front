export interface IRule {
  text: string
  required: boolean
  completed: boolean
}

export interface IProject {
  _id: string
  title: string
  description: string
  location: string
  theme: string
  platform: string
  subscribers: number
  reward: number
  deadline: Date
  rules: IRule[]
  proposals: IProposal[]
  createdAt: Date
  updatedAt: Date
}

export interface IProposal {
  status: string
  channelData: any
  submitAt: Date
  initiatorId: string
  projectId: string
}

export interface IChannel {
  _id: string
  name: string
  type: string
  url: string
  platform: string
  interests: string[]
  location: string
  language: string
  ownerId: string
  __v: number
}

export interface IUser {
  _id: string
  name: string
  telegram_id: string
  email: string
  avatar: string
  location: string
  role: string
  channels: IChannel[]
  telegramInitData: string
  username: string
  referrals: IUser[]
  __v: number
}
