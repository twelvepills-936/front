import { FC } from 'react'
import classNames from 'classnames'
import s from './StepTabs.module.scss'

type StepTabsProps = {
  currentStep: number
  steps: string[]
  setCurrentStep: (step: number) => void
}

export const StepTabs: FC<StepTabsProps> = ({ currentStep, steps }) => {
  return (
    <div className={s.tabsWrapper}>
      {steps.map((step, index) => {
        const isCurrent = currentStep === index + 1
        const isCompleted = currentStep > index + 1
        const isError = currentStep === 3 && index === 2
        const isSuccess = currentStep === 4

        return (
          <div
            key={index}
            className={classNames(s.tab, {
              [s.active]: isCurrent && !isError && !isSuccess,
              [s.error]: isError,
              [s.success]: isCompleted || (isSuccess && index === 2),
            })}
          >
            {step}
          </div>
        )
      })}
    </div>
  )
}
