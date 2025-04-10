import { FC, PropsWithChildren } from 'react'
import { useSettingsButton } from '@/shared/hooks/useSettingsButton'

export const Layout: FC<PropsWithChildren> = (props) => {
  const { children } = props

  useSettingsButton()

  return children
}
