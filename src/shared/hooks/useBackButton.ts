import { useEffect } from 'react'
import { backButton, useSignal, hapticFeedback } from '@telegram-apps/sdk-react'
import { useNavigate, To } from 'react-router-dom'

type BackButtonParams = {
  url?: To
  shouldDisplay?: boolean
  onClick?: () => void
  withNavigate?: boolean
}

export const useBackButton = (params?: BackButtonParams) => {
  const isMounted = useSignal(backButton.isMounted)
  const navigate = useNavigate()

  useEffect(() => {
    if (isMounted) {
      const listener = () => {
        if (params?.url) {
          navigate(params.url)
          hapticFeedback.impactOccurred('light')
          return
        }
        if (params?.onClick) {
          params.onClick?.()

          hapticFeedback.impactOccurred('light')
        }

        hapticFeedback.impactOccurred('light')
        if (params?.withNavigate === undefined || params.withNavigate === true)
          navigate(-1)
      }

      backButton.onClick(listener)
      return () => {
        backButton.offClick(listener)
      }
    }
  }, [isMounted, navigate, params])

  useEffect(() => {
    if (isMounted) {
      backButton.show()
    }
    return () => {
      backButton.hide()
    }
  }, [isMounted])
}
