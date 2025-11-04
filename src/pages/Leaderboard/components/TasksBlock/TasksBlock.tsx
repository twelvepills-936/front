import { FC, useState } from 'react'
import cx from 'classnames'
import CheckmarkIcon from '@/shared/assets/icons/checkmark.svg'
import ChevronIcon from '@images/icons/chevron.svg'
import s from './TasksBlock.module.scss'

const TASKS_LIST_MOCK = [
  {
    label: 'Пройди верификацию',
    reward: 200,
  },
  {
    label: 'Добавь Telegram канал',
    reward: 100,
  },
  {
    label: 'Добавь YouTube канал',
    reward: 100,
  },
  {
    label: 'Добавь TikTok аккаунт',
    reward: 100,
  },
  {
    label: 'Добавь группу ВКонтакте',
    reward: 100,
  },
]

export const TasksBlock: FC = () => {
  const [isTasksListOpened, setIsTasksListOpened] = useState<boolean>(false)

  const toggleTasksList = () => {
    setIsTasksListOpened((prev) => !prev)
  }

  return (
    <div className={s.wrapper}>
      <div className={s.info_header} onClick={toggleTasksList}>
        <div className={s.info_wrapper}>
          <h5 className={s.title}>Быстрый запуск</h5>
          <p className={s.description}>Выполни 5 заданий и получи 600XP</p>
        </div>
        <div
          className={cx(s.chevron_icon, {
            [s.active]: isTasksListOpened,
          })}
        >
          <ChevronIcon />
        </div>
      </div>

      {isTasksListOpened && (
        <div className={s.tasks_list}>
          {TASKS_LIST_MOCK.map(({ label, reward }, idx) => (
            <div key={idx} className={s.tasks_list__item}>
              <div className={s.left_side_wrapper}>
                <CheckmarkIcon />
                <span className={s.tasks_list__item__label}>{label}</span>
              </div>
              <span className={s.tasks_list__item__reward}>{reward} XP</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
