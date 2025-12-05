import { FC } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppRoutes } from '@/shared/constants/routes'
import { sendMetrikaGoal, MetrikaGoals } from '@/shared/utils/metrika'
import ChevronIcon from '@images/icons/chevron.svg'
import MockProjectAvatar from '@images/test-project-icon.webp'
import s from './TaskCard.module.scss'

type TaskCardProps = {
  title: string
  platform: string
  reward: number
  xp_reward: number
  image?: string
  id: string
}

export const TaskCard: FC<TaskCardProps> = (props) => {
  const { title, platform, reward, xp_reward, image, id } = props

  const navigate = useNavigate()

  const handleTaskClick = () => {
    sendMetrikaGoal(MetrikaGoals.TASK_OPEN, { taskId: id, title, platform })
    navigate(AppRoutes.Task.replace(':id', id.toString()))
  }

  return (
    <div
      className={s.wrapper}
      onClick={handleTaskClick}
    >
      <div className={s.left_side_wrapper}>
        {image && (
          <img
            alt="Project avatar"
            className={s.task_image}
            src={MockProjectAvatar}
          />
        )}

        <div className={s.info_wrapper}>
          <h4 className={s.title}>{title}</h4>
          <span className={s.platform_label}>{platform}</span>
        </div>
      </div>

      <div className={s.right_side_wrapper}>
        <div className={s.rewards_wrapper}>
          <span className={s.reward_label}>{reward} ₽</span>
          <span className={s.xp_label}>{xp_reward} XP</span>
        </div>

        <ChevronIcon />
      </div>
    </div>
  )
}
