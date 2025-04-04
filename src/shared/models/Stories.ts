export interface IStories {
  id: string
  text?: string
  bg: string
  icon?: string
  onClick?: () => void
  stories: Array<{
    url: string
    type?: 'image' | 'video'
    header?: {
      heading: string
      subheading: string
      profileImage?: string
    }
    duration?: number
  }>
}
