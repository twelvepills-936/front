import { FC, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getUserTasks } from '@/shared/api/tasks'
import { useBackButton } from '@/shared/hooks/useBackButton'
import { Container } from '@/shared/ui/Container/Container'
import { Tabs } from '@/shared/ui/Tabs/Tabs'
import { TaskCard } from '@/shared/ui/TaskCard/TaskCard'
import s from './UserTasks.module.scss'

const tabsData = [
  {
    label: 'В процессе',
    value: 'in_progress',
  },
  {
    label: 'Выполненные',
    value: 'completed',
  },
  {
    label: 'Отклоненные',
    value: 'rejected',
  },
]

export const UserTasks: FC = () => {
  useBackButton()

  const [activeTab, setActiveTab] = useState(tabsData[0])

  const { data: userTasksResponse, isLoading } = useQuery({
    queryKey: ['userTasks', activeTab.value],
    queryFn: () => getUserTasks(activeTab.value),
  })

  // Extract data from axios response
  const userTasks = userTasksResponse?.data || []

  // Map API response to TaskCard props
  const currentTasks = useMemo(() => {
    if (!userTasks || userTasks.length === 0) {
      return []
    }

    // Filter by status and map to TaskCard format
    return userTasks
      .filter((submission: any) => {
        // Map API status to tab status
        const status = submission.status
        if (activeTab.value === 'in_progress') {
          return status === 'in_progress'
        }
        if (activeTab.value === 'completed') {
          return status === 'completed'
        }
        if (activeTab.value === 'rejected') {
          return status === 'rejected'
        }
        return false
      })
      .map((submission: any) => {
        // API may return task data populated or just task ID
        // Check if task is populated (object) or just ID (string)
        const taskData = typeof submission.task === 'object' 
          ? submission.task 
          : null
        
        return {
          id: taskData?._id || submission.task || submission._id,
          title: taskData?.title || submission.taskTitle || 'Задание',
          platform: taskData?.platform || submission.platform || 'telegram',
          reward: taskData?.reward || submission.reward || 0,
          xp_reward: taskData?.reward ? Math.floor(taskData.reward / 10) : (submission.xp_reward || 0),
        }
      })
  }, [userTasks, activeTab.value])

  return (
    <Container>
      <div className={s.wrapper}>
        <h1 className={s.title}>Задания</h1>
        <Tabs activeTab={activeTab} onChange={setActiveTab} tabs={tabsData} />
        <div className={s.tasks_wrapper}>
          {isLoading ? (
            <div style={{ textAlign: 'center', padding: '20px' }}>
              Загрузка...
            </div>
          ) : currentTasks.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '20px' }}>
              Нет заданий
            </div>
          ) : (
            currentTasks.map((task) => (
              <TaskCard
                key={task.id}
                id={task.id}
                title={task.title}
                platform={task.platform}
                reward={task.reward}
                xp_reward={task.xp_reward}
              />
            ))
          )}
        </div>
      </div>
    </Container>
  )
}
