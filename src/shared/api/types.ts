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
