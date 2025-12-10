import { FC } from 'react'
import classNames from 'classnames'
import { ITaskStep } from '@/shared/api/tasks'
import s from './StepTabs.module.scss'
import { rejected_statuses } from '../Submit/constants'

type StepTabsProps = {
  currentStep: number
  steps: ITaskStep[]
  status: string
}

export const StepTabs: FC<StepTabsProps> = (props) => {
  const { currentStep, steps, status } = props

  const isRejectedStatus = rejected_statuses.includes(status)

  return (
    <div className={s.tabsWrapper}>
      {steps.map(({ title }, idx) => {
        const stepNumber = idx + 1
        const isCurrent = currentStep === stepNumber
        const isCompleted = currentStep > stepNumber
        // const isError = currentStep === 3 && index === 2
        // const isSuccess = currentStep === 4

        return (
          <div
            key={idx}
            className={classNames(s.tab, {
              [s.active]: isCurrent && !isRejectedStatus,
              [s.error]: isCurrent && isRejectedStatus,
              [s.success]: isCompleted || status === 'approved',
            })}
            style={{ cursor: 'default' }}
          >
            {stepNumber}. {title}
          </div>
        )
      })}
    </div>
  )
}
