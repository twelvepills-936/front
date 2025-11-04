import { FC } from 'react'
import classNames from 'classnames'
import s from './StepTabs.module.scss'
import { rejected_statuses } from '../Submit/constants'

type StepTabsProps = {
  currentStep: number
  steps: string[]
  setCurrentStep: (step: number) => void
  status: string
}

export const StepTabs: FC<StepTabsProps> = (props) => {
  const { currentStep, steps, status } = props

  const isRejectedStatus = rejected_statuses.includes(status)

  return (
    <div className={s.tabsWrapper}>
      {steps.map((step, idx) => {
        const isCurrent = currentStep === idx + 1
        const isCompleted = currentStep > idx + 1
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
          >
            {idx + 1}. {step}
          </div>
        )
      })}
    </div>
  )
}
