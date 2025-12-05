import { FC, PropsWithChildren, useEffect } from 'react'
import {
  setMiniAppBackgroundColor,
  viewport,
  themeParams,
  useSignal,
} from '@telegram-apps/sdk-react'
import cx from 'classnames'
import { useLocation } from 'react-router-dom'
import { useSettingsButton } from '@/shared/hooks/useSettingsButton'
import s from './Layout.module.scss'

export const Layout: FC<PropsWithChildren> = (props) => {
  const { children } = props
  const location = useLocation()

  const secondaryBackgroundColor = useSignal(
    themeParams.secondaryBackgroundColor
  )

  useSettingsButton()

  useEffect(() => {
    if (secondaryBackgroundColor) {
      setMiniAppBackgroundColor(secondaryBackgroundColor)
    }
  }, [secondaryBackgroundColor])

  // Сброс скролла при смене маршрута
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className={cx(s.wrapper, viewport.isFullscreen() && s.full_screen)}>
      {children}
    </div>
  )
}
