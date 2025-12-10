export interface IRule {
  text: string
}

export interface IProject {
  _id: string
  title: string
  description: string
  location: string
  theme: string
  image?: string
  briefing?: string
  platform: string
  subscribers: number
  reward: number
  deadline: Date
  rules: IRule[]
  proposals: IProposal[]
  createdAt: Date
  updatedAt: Date
  promoted: boolean
}

export interface IProposal {
  _id: string
  status: {
    value:
      | 'waiting_approval'
      | 'waiting_channel_approval'
      | 'waiting_attachments_approval'
      | 'approved'
      | 'rejected'
      | 'channel_approved'
      | 'channel_rejected'
      | 'attachments_rejected'
      | 'attachments_approved'
    details: string[]
  }
  channelId: string
  submitAt: Date
  initiatorId: string
  projectId: string
  erid: string
  attachments: string
  deadline: Date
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

export interface IReferral {
  profile: IUser
  referral_stats: {
    completed_tasks_count: number
    earnings: number
  }
}

export type ProposaledUserProject = {
  _id: string
  deadline: string
  description: string
  location: string
  platform: string
  reward: number
  theme: string
  title: string
}

export interface IUser {
  _id: string
  name: string
  telegram_id: string
  avatar: string
  location: string
  role: string
  channels: IChannel[]
  telegramInitData: string
  username: string
  referrals: IReferral[]
  createdAt: string
  verified: boolean
  saved_projects: IProject[]
  __v: number
  xp?: number // User's experience points (rating). Should default to 0 for new users
  place?: number // User's place in leaderboard. Should default to 1 or calculated based on XP
}

export interface ITransaction {
  date: Date
  type: 'withdrawal' | 'referral' | 'deposit' | 'receive'
  amount: number
  status: 'pending' | 'approved' | 'rejected' | 'completed'
  description?: string
  _id: string
}

export interface IWithdrawMethod {
  type: 'crypto_wallet' | 'bank_account'
  details: string
}

export interface IWallet {
  _id: string
  user: {
    _id: string
    name: string
  }
  balance: number
  total_earned: number
  balance_available: number
  transactions: ITransaction[]
  withdrawMethods: IWithdrawMethod[]
}

export type WithdrawParams = {
  userId: string
  amount: number
  method_type: 'crypto_wallet' | 'bank_account'
  details: string
}

export type UpdateChannelParams = Pick<
  IChannel,
  'interests' | 'type' | 'location' | '_id'
>

export type UpdateProposalAttachmentsParams = {
  text: string
  files: File[]
}

export type ProposalRes = {
  status: {
    value:
      | 'waiting_approval'
      | 'waiting_channel_approval'
      | 'waiting_attachments_approval'
      | 'approved'
      | 'rejected'
      | 'channel_approved'
      | 'channel_rejected'
  }
  attachments: {
    text?: string
    files: string[]
  }
  _id: string
  channelId: string
  initiatorId: string
  projectId: {
    _id: string
    title: string
    image: string
  }
  submitAt: string
  __v: 0
}
