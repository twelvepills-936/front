import {
  openLink as openExternalLink,
  openTelegramLink,
} from '@telegram-apps/sdk-react'

export const openLink = (link: string) => {
  if (link.includes('t.me/')) {
    openTelegramLink(link)
    return
  }

  openExternalLink(link)
}
