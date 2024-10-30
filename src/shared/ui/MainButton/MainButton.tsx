import { useEffect } from 'react'
import { mainButton, RGB } from '@telegram-apps/sdk-react'

type MainButtonProps = {
  onClick: () => void
  hasShineEffect?: boolean
  isEnabled?: boolean
  isLoaderVisible?: boolean
  isVisible?: boolean
  text: string
  textColor?: RGB
  backgroundColor?: RGB
}

const MainButton = (props: MainButtonProps) => {
  const { onClick, ...mainButtonParams } = props

  useEffect(() => {
    mainButton.mount()

    mainButton.onClick(onClick)
    mainButton.setParams({
      isVisible: true,
      ...mainButtonParams,
    })

    return () => {
      mainButton.offClick(onClick)
      mainButton.setParams({
        isVisible: false,
        ...mainButtonParams,
      })

      mainButton.unmount()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClick])

  return null
}

export default MainButton
