import { PropsWithChildren, useEffect } from 'react'
import { backButton } from '@telegram-apps/sdk-react'
import { useNavigate } from 'react-router-dom'

export const PageWrapper = ({
  children,
  back = true,
}: PropsWithChildren<{
  /**
   * True if it is allowed to go back from this page.
   */
  back?: boolean
}>) => {
  const navigate = useNavigate()

  useEffect(() => {
    if (back) {
      backButton.show()
      return backButton.onClick(() => {
        navigate(-1)
      })
    }
    backButton.hide()
  }, [back])

  return <>{children}</>
}
