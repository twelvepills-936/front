import { FC } from 'react'
import { openLink } from '@telegram-apps/sdk-react'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { faceBaseLink } from '@/shared/constants'
import { useBackButton } from '@/shared/hooks/useBackButton'
import { Container } from '@/shared/ui/Container/Container'
import LeaderboardMockImage from '@images/leaderboard_mock_image.png'
import { BloggersList, StatsBlock, TasksBlock } from './components'
import s from './Leaderboard.module.scss'

export const Leaderboard: FC = () => {
  useBackButton()
  const { user } = useUserContext()

  const handleRulesClick = () => {
    if (confirm('Перейти на страницу с правилами?')) {
      openLink(faceBaseLink)
    }
  }

  // Use place from API if available, otherwise default to 1 (if all users have 0 XP, they're all on 1st place)
  const userPlace = user?.place ?? 1
  const userXp = user?.xp ?? 0

  return (
    <div className={s.wrapper}>
      <Container>
        <div className={s.leaderboard_info}>
          <img
            alt="Leaderboard Mock"
            className={s.leaderboard_info__image}
            src={LeaderboardMockImage}
          />
          <h1 className={s.leaderboard_info__title}>Рейтинг блогеров</h1>
          <p className={s.leaderboard_info__description}>
            Попадай в ТОП-3 месяца и получай дополнительное вознаграждение 1000₽
          </p>

          <StatsBlock place={userPlace} xp={userXp} />
          <TasksBlock />
          <span
            className={s.leaderboard_info__link}
            onClick={handleRulesClick}
          >
            Правила проведения акции
          </span>
        </div>
      </Container>
      <BloggersList />
    </div>
  )
}
