import { FC, useMemo, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { StoriesViewer } from '@/features/StoriesViewer/StoriesViewer'
import { IStories } from '@/shared/models/Stories'
import { StoriesUI } from '@/shared/ui/StoriesUI/StoriesUI'
import s from './StoriesBlock.module.scss'
import { useStoriesData } from '../../mock'

export const StoriesBlock: FC = () => {
  const [isStoriesViewerOpen, setIsStoriesViewerOpen] = useState(false)
  const [currentStoryBlockId, setCurrentStoryBlockId] = useState<string | null>(
    null
  )

  const storiesData = useStoriesData()

  const transformedStoriesData = useMemo(() => {
    const currentStories =
      storiesData.find(({ id }) => id === currentStoryBlockId)?.stories || []

    return currentStories.map(({ url }) => ({ url }))
  }, [currentStoryBlockId, storiesData])

  const handleStoryBlockClick = (id: string) => {
    setCurrentStoryBlockId(id)
    setIsStoriesViewerOpen(true)
  }

  return (
    <>
      {isStoriesViewerOpen && (
        <div className={s.stories_viewer_wrapper}>
          <StoriesViewer
            onClose={() => setIsStoriesViewerOpen(false)}
            stories={transformedStoriesData}
          />
        </div>
      )}
      <Swiper
        //   className={s.stories_wrapper}
        slidesPerView={3.5}
        style={{ paddingLeft: 16, paddingTop: 26 }}
      >
        {storiesData.map((item) => (
          <SwiperSlide key={item.id} style={{ width: '33%' }}>
            <StoriesUI
              onClick={() => handleStoryBlockClick(item.id)}
              storiesData={item as IStories}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  )
}
