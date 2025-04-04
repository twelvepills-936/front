import { useEffect } from 'react'
import { backButton, useSignal } from '@telegram-apps/sdk-react'
import { useNavigate, useLocation } from 'react-router-dom'

type BackButtonParams = {
  url?: string
  shouldDisplay?: boolean
  onClick?: () => void
}

export const useBackButton = (params?: BackButtonParams) => {
  const isMounted = useSignal(backButton.isMounted)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (isMounted) {
      backButton.show()
      const listener = () => {
        if (params?.url) {
          navigate(params.url)
          return
        }
        if (params?.onClick) {
          params.onClick()
        }

        navigate(-1)
      }
      backButton.onClick(listener)
      return () => {
        backButton.hide()
        backButton.offClick(listener)
      }
    }
  }, [isMounted, location.state?.from])
}
