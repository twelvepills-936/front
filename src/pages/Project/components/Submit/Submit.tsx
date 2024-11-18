import { FC, useEffect, useState } from 'react'
import classNames from 'classnames'
// import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import Cancel from '@/shared/assets/icons/cancel.svg'
// import RefLinkIcon from '@/shared/assets/icons/ref_modal-icon.svg'
import Ton from '@/shared/assets/icons/ton.svg'
import TestAvatar from '@/shared/assets/images/test-avatar.png'
import { Button } from '@/shared/ui/Button/Button'
import { Loader } from '@/shared/ui/Loader/Loader'
import { ProjectSelect } from '@/shared/ui/ProjectSelect/ProjectSelect'
import s from './Submit.module.scss'
import { StepTabs } from '../StepTabs/StepTabs'

export const SUBMIT_MODAL = 'SUBMIT_MODAL'

interface SubmitProps {
  onClick?: () => void
}

export const Submit: FC<SubmitProps> = () => {
  // const { onClick } = props

  const [step, setStep] = useState(1)

  // const { closeModal } = useModalQueue()

  const handleNextStep = () => setStep((prevStep) => Math.min(prevStep + 1, 4))
  const handlePreviousStep = () =>
    setStep((prevStep) => Math.max(prevStep - 1, 1))

  useEffect(() => {
    if (step === 2) {
      const timer = setTimeout(() => {
        setStep(3)
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [step])

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className={s.step_content}>
            <h2 className={s.title}>Submit a response</h2>
            <p className={s.sub_title}>
              Select your channel to receive personal ERID
            </p>
            <div className={s.projects}>
              <ProjectSelect
                avatar={TestAvatar}
                onClick={() => console.log('Card clicked')}
                projectName="Nikita Webflow"
                projectType="Personal blog"
                selected={true}
                variant={true}
              />
              <div className={s.line} />
              <ProjectSelect
                avatar={TestAvatar}
                onClick={() => console.log('Card clicked')}
                projectName="Nikita Webflow"
                projectType="Personal blog"
                selected={false}
                variant={true}
              />
            </div>
            <div className={s.btn_block}>
              <Button className={s.send_btn} onClick={handleNextStep}>
                Send response
              </Button>
            </div>
          </div>
        )
      case 2:
        return (
          <div className={s.step_content}>
            <h2 className={s.title}>Waiting result of response...</h2>
            <p className={s.sub_title}>
              We’ll check you channel and create erid
            </p>

            <Loader />
            <div className={s.btn_block}>
              <Button className={s.cancel_btn} onClick={handlePreviousStep}>
                Cancel
              </Button>
            </div>
          </div>
        )
      case 3:
        return (
          <div className={s.step_content}>
            <h2 className={s.title}>Your submission is declined</h2>
            <p className={s.sub_title}>And here’s the reason</p>
            <div className={s.errors}>
              <span className={s.error}>
                <Cancel /> Post doesn’t include a screenshare
              </span>
              <div className={s.errors_line}></div>
              <span className={s.error}>
                <Cancel /> Post doesn’t include a screenshare
              </span>
            </div>
            <div className={s.btn_block}>
              <Button className={s.try_btn} onClick={handleNextStep}>
                Try again
              </Button>
            </div>
          </div>
        )
      case 4:
        return (
          <div className={s.step_content}>
            <h2 className={s.title}>Your submission is approved</h2>
            <p className={s.sub_title}>Thank you for your attention!</p>
            <div className={s.reward}>
              <div className={s.reward_left}>
                <Ton />
                <div className={s.reward_info}>
                  <span className={s.reward_name}>Webflow Clone...</span>
                  <span className={s.reward_date}>01.01.24</span>
                </div>
              </div>
              <div className={s.reward_right}>
                <span className={s.price}>20 USDT</span>
                <span className={s.status}>Received</span>
              </div>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div
      className={classNames(
        s.modal,
        { [s.mini]: step === 4 },
        { [s.two_step]: step === 2 }
      )}
    >
      <div className={s.wrapper}>
        <StepTabs
          currentStep={step}
          setCurrentStep={setStep}
          steps={['Response', 'Proposal', 'Result']}
        />
        <div className={s.content}>
          {renderStepContent()}

          {/* <Button
            className={s.button}
            onClick={() => {
              onClick?.()
              closeModal(SUBMIT_MODAL)
            }}
          >
            <RefLinkIcon />
            Proposal
          </Button> */}
        </div>
      </div>
    </div>
  )
}
