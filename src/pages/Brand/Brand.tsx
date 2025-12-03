import { FC, useState } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { retrieveLaunchParams, viewport } from '@telegram-apps/sdk-react'
import cx from 'classnames'
import { useParams } from 'react-router-dom'
import { getBrand, saveBrand, unsaveBrand } from '@/shared/api/brands/queries'
import { getBrandTasks } from '@/shared/api/tasks/queries'
import NotSaved from '@/shared/assets/icons/not-saved.svg'
import Saved from '@/shared/assets/icons/saved.svg'
import Share from '@/shared/assets/icons/shared.svg'
import TestIcon from '@/shared/assets/images/test-project-icon.webp'
import { useBackButton } from '@/shared/hooks/useBackButton'
import { useClipboard } from '@/shared/hooks/useClipboard'
import { Container } from '@/shared/ui/Container/Container'
import { MDDescriptionBlock } from '@/shared/ui/MDDescriptionBlock/MDDescriptionBlock'
import { TaskCard } from '@/shared/ui/TaskCard/TaskCard'
import s from './Brand.module.scss'

export const Brand: FC = () => {
  useBackButton()

  const { id } = useParams()
  const [isSaved, setIsSaved] = useState<boolean>(false)

  const { platform } = retrieveLaunchParams()
  const { copyToClipboard } = useClipboard()

  // Загрузка бренда
  const { data: brand, isLoading: isBrandLoading } = useQuery({
    queryKey: ['brand', id],
    queryFn: () => getBrand(id!),
    enabled: !!id,
  })

  // Загрузка тасок бренда
  const { data: tasks, isLoading: isTasksLoading } = useQuery({
    queryKey: ['brand-tasks', id],
    queryFn: () => getBrandTasks(id!),
    enabled: !!id,
  })

  const { mutate: saveBrandMutation } = useMutation({
    mutationFn: (id: string) => saveBrand(id),
  })

  const { mutate: unsaveBrandMutation } = useMutation({
    mutationFn: (id: string) => unsaveBrand(id),
  })

  // Обновляем is_saved из данных бренда
  useState(() => {
    if (brand) {
      setIsSaved(brand.is_saved)
    }
  })

  const handleSaveClick = async () => {
    if (!id) return

    console.log('id', id)

    try {
      if (isSaved) {
        unsaveBrandMutation(id)
        setIsSaved(false)
      } else {
        saveBrandMutation(id)
        setIsSaved(true)
      }
    } catch (error) {
      console.error('Error toggling save:', error)
      alert('Ошибка при сохранении')
    }
  }

  const handleShareClick = () => {
    const isMobile = platform === 'ios' || platform === 'android'

    const decodedShareCode = btoa(`brandId|${id}`)

    const referralLink =
      import.meta.env.VITE_TG_APP_LINK + `?startapp=${decodedShareCode}`

    if (isMobile && navigator?.share) {
      navigator.share({
        title: 'Посмотри этот бренд в FaceBase!',
        url: referralLink,
      })

      return
    }

    copyToClipboard(referralLink, () =>
      alert('Ссылка скопирована в буфер обмена!')
    )
  }

  if (isBrandLoading || isTasksLoading) {
    return (
      <div
        className={cx(s.wrapper, { [s.full_screen]: viewport.isFullscreen() })}
      >
        <Container>
          <div style={{ textAlign: 'center', padding: '20px' }}>
            Загрузка...
          </div>
        </Container>
      </div>
    )
  }

  if (!brand) {
    return (
      <div
        className={cx(s.wrapper, { [s.full_screen]: viewport.isFullscreen() })}
      >
        <Container>
          <div style={{ textAlign: 'center', padding: '20px' }}>
            Бренд не найден
          </div>
        </Container>
      </div>
    )
  }

  return (
    <div
      className={cx(s.wrapper, {
        [s.full_screen]: viewport.isFullscreen(),
      })}
    >
      <Container>
        <div className={s.top_block}>
          <div className={s.header_actions}>
            <div className={s.shared} onClick={handleShareClick}>
              <Share />
            </div>
            <div className={s.saved} onClick={handleSaveClick}>
              {isSaved ? <Saved /> : <NotSaved />}
            </div>
          </div>

          <img
            alt="campaign-image"
            className={s.campaing_image}
            onError={(e) => {
              e.currentTarget.src = TestIcon
            }}
            src={brand.image || TestIcon}
            style={{ objectFit: 'contain' }}
          />

          <div className={s.info_wrapper}>
            <span className={s.title}>{brand.title}</span>
            <span className={s.description}>{brand.description}</span>
          </div>

          <div className={s.tasks_wrapper}>
            {tasks?.data && tasks.data.length > 0 ? (
              tasks.data.map((task) => (
                <TaskCard
                  key={task._id}
                  id={task._id}
                  platform={brand.platform}
                  reward={task.reward}
                  title={task.title}
                  xp_reward={task.reward / 10}
                />
              ))
            ) : (
              <div style={{ textAlign: 'center', padding: '20px' }}>
                У этого бренда пока нет активных задач
              </div>
            )}
          </div>
        </div>
      </Container>

      <MDDescriptionBlock content={brand.description} title="Описание" />
    </div>
  )
}
