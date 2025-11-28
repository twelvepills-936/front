import { FC, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getUserTasks } from '@/shared/api/tasks'
import { useBackButton } from '@/shared/hooks/useBackButton'
import { Container } from '@/shared/ui/Container/Container'
import { Tabs } from '@/shared/ui/Tabs/Tabs'
import { TaskCard } from '@/shared/ui/TaskCard/TaskCard'
import { USER_TASKS } from './mock'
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

  const { data: userTasks } = useQuery({
    queryKey: ['userTasks', activeTab.value],
    queryFn: () => getUserTasks(activeTab.value),
  })

  console.log(userTasks)

  const currentTasks = useMemo(() => {
    return USER_TASKS.filter((task) => task.status === activeTab.value)
  }, [activeTab.value])

  return (
    <Container>
      <div className={s.wrapper}>
        <h1 className={s.title}>Задания</h1>
        <Tabs activeTab={activeTab} onChange={setActiveTab} tabs={tabsData} />
        <div className={s.tasks_wrapper}>
          {currentTasks.map((task, idx) => (
            <TaskCard {...task} key={idx} image="test" />
          ))}
        </div>
      </div>
    </Container>
  )
}
