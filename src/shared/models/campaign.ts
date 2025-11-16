export interface ICampaign {
  id: number | string
  title: string
  reward: number
  description: string
  is_promoted: boolean
  platforms: string[]
  image?: string
  is_saved?: boolean
}
