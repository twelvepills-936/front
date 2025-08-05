import { FC, useEffect } from 'react'
import { viewport } from '@telegram-apps/sdk-react'
import Stories from 'react-insta-stories'
import type { Story as InstaStory } from 'react-insta-stories/dist/interfaces'
import { useBackButton } from '@/shared/hooks/useBackButton'
import s from './StoriesViewer.module.scss'

interface StoriesViewerProps {
  stories: InstaStory[]
  onClose: () => void
}

export const StoriesViewer: FC<StoriesViewerProps> = (props) => {
  const { stories, onClose } = props

  useBackButton({
    onClick: onClose,
  })

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden'

      const elements = document.querySelectorAll('*')
      elements.forEach((el) => {
        const element = el as HTMLElement
        if (
          element.style.overflow === 'auto' ||
          element.style.overflow === 'scroll'
        ) {
          element.dataset.originalOverflow = element.style.overflow
          element.style.overflow = 'hidden'
        }
      })

      return () => {
        document.body.style.overflow = 'auto'

        elements.forEach((el) => {
          const element = el as HTMLElement
          if (element.dataset.originalOverflow) {
            element.style.overflow = element.dataset.originalOverflow
            delete element.dataset.originalOverflow
          }
        })
      }
    }
  }, [])

  return (
    <div
      className={`${s.wrapper} ${viewport.isFullscreen() ? s.full_screen : ''}`}
    >
      <Stories
        defaultInterval={5000}
        height={viewport.isFullscreen() ? '90vh' : '100vh'}
        isPaused={true}
        onAllStoriesEnd={onClose}
        preloadCount={2}
        stories={stories}
        storyContainerStyles={{
          backgroundColor: 'var(--tg-theme-secondary-bg-color)',
        }}
        storyInnerContainerStyles={{
          backgroundColor: 'var(--tg-theme-secondary-bg-color)',
        }}
        storyStyles={{
          backgroundColor: 'var(--tg-theme-secondary-bg-color)',
        }}
        width={'100vw'}
      />
    </div>
  )
}
