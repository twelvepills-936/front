import { useEffect } from 'react'
import { backButton } from '@telegram-apps/sdk-react'
import { useNavigate } from 'react-router-dom'

const BackButton = () => {
  const navigate = useNavigate()

  useEffect(() => {
    backButton.show()

    const handleBackButtonClick = () => {
      navigate(-1)
    }

    backButton.onClick(handleBackButtonClick)

    return () => {
      backButton.hide()
      backButton.offClick(handleBackButtonClick)
    }
  }, [navigate])

  return null
}

export default BackButton
