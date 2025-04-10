import { useEffect } from 'react'
import { useSignal, settingsButton } from '@telegram-apps/sdk-react'
import { useNavigate } from 'react-router-dom'
import { AppRoutes } from '../constants/routes'

export const useSettingsButton = () => {
  const isSettingsButtonMounted = useSignal(settingsButton.isMounted)

  const navigate = useNavigate()

  useEffect(() => {
    if (isSettingsButtonMounted) {
      settingsButton.show()
      const handleClick = () => {
        navigate(AppRoutes.Settings)
      }

      settingsButton.onClick(handleClick)

      return () => {
        settingsButton.offClick(handleClick)
      }
    }
  }, [isSettingsButtonMounted, navigate])
}
