import { FC, useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import classNames from 'classnames'
// import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import { useTranslation } from 'react-i18next'
import { getUser } from '@/shared/api'
import { IChannel } from '@/shared/api/types'
import Cancel from '@/shared/assets/icons/cancel.svg'
// import RefLinkIcon from '@/shared/assets/icons/ref_modal-icon.svg'
import Ton from '@/shared/assets/icons/ton.svg'
import TestAvatar from '@/shared/assets/images/test-avatar.png'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { Button } from '@/shared/ui/Button/Button'
import { Loader } from '@/shared/ui/Loader/Loader'
import { ProjectSelect } from '@/shared/ui/ProjectSelect/ProjectSelect'
import s from './Submit.module.scss'
import { StepTabs } from '../StepTabs/StepTabs'

export const SUBMIT_MODAL = 'SUBMIT_MODAL'

const Step = () => {
  const { t } = useTranslation(HOME_NAMESPACE)
  return [
    t('response', { ns: HOME_NAMESPACE }),
    t('proposal', { ns: HOME_NAMESPACE }),
    t('result', { ns: HOME_NAMESPACE }),
  ]
}
interface SubmitProps {
  onClick?: () => void
}

export const Submit: FC<SubmitProps> = () => {
  // const { onClick } = props

  const [selectedChannel, setSelectedChannel] = useState<IChannel | null>(null)

  const { t } = useTranslation([HOME_NAMESPACE])

  const [step, setStep] = useState(1)

  // const { closeModal } = useModalQueue()

  const { data: userInfo } = useQuery({
    queryKey: ['userInfo'],
    queryFn: getUser,
  })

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
            <h2 className={s.title}>
              {t('submit_response', { ns: HOME_NAMESPACE })}
            </h2>
            <p className={s.sub_title}>
              {t('select_channel', { ns: HOME_NAMESPACE })}
            </p>
            <div className={s.projects}>
              {userInfo?.channels.map((channel, idx) => (
                <>
                  <ProjectSelect
                    avatar={TestAvatar}
                    onClick={() => setSelectedChannel(channel)}
                    projectName={channel.name}
                    projectType={channel.type}
                    selected={channel._id === selectedChannel?._id}
                    variant={true}
                  />
                  {idx !== userInfo?.channels.length - 1 && (
                    <div className={s.line} />
                  )}
                </>
              ))}
              {!userInfo?.channels.length && (
                <p className={s.sub_title}>Create your first channel!</p>
              )}
            </div>
            {userInfo && userInfo?.channels.length > 0 && (
              <div className={s.btn_block}>
                <Button className={s.send_btn} onClick={handleNextStep}>
                  {t('send_response', { ns: HOME_NAMESPACE })}
                </Button>
              </div>
            )}
          </div>
        )
      case 2:
        return (
          <div className={s.step_content}>
            <h2 className={s.title}>
              {t('waiting_result', { ns: HOME_NAMESPACE })}...
            </h2>
            <p className={s.sub_title}>
              {t('check_channel', { ns: HOME_NAMESPACE })}
            </p>

            <Loader />
            <div className={s.btn_block}>
              <Button className={s.cancel_btn} onClick={handlePreviousStep}>
                {t('cancel', { ns: HOME_NAMESPACE })}
              </Button>
            </div>
          </div>
        )
      case 3:
        return (
          <div className={s.step_content}>
            <h2 className={s.title}>
              {' '}
              {t('declined_submission', { ns: HOME_NAMESPACE })}
            </h2>
            <p className={s.sub_title}>
              {' '}
              {t('declined_reason', { ns: HOME_NAMESPACE })}
            </p>
            <div className={s.errors}>
              <span className={s.error}>
                <Cancel />{' '}
                {t('post_missing_screenshare', { ns: HOME_NAMESPACE })}
              </span>
              <div className={s.errors_line}></div>
              <span className={s.error}>
                <Cancel />
                {t('post_missing_screenshare', { ns: HOME_NAMESPACE })}
              </span>
            </div>
            <div className={s.btn_block}>
              <Button className={s.try_btn} onClick={handleNextStep}>
                {t('try_again', { ns: HOME_NAMESPACE })}
              </Button>
            </div>
          </div>
        )
      case 4:
        return (
          <div className={s.step_content}>
            <h2 className={s.title}>
              {t('approved_submission', { ns: HOME_NAMESPACE })}
            </h2>
            <p className={s.sub_title}>
              {t('thank_you', { ns: HOME_NAMESPACE })}!
            </p>
            <div className={s.reward}>
              <div className={s.reward_left}>
                <Ton />
                <div className={s.reward_info}>
                  <span className={s.reward_name}>
                    {t('webflow_clone', { ns: HOME_NAMESPACE })}...
                  </span>
                  <span className={s.reward_date}>01.01.24</span>
                </div>
              </div>
              <div className={s.reward_right}>
                <span className={s.price}>20 USDT</span>
                <span className={s.status}>
                  {t('received', { ns: HOME_NAMESPACE })}
                </span>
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
        <StepTabs currentStep={step} setCurrentStep={setStep} steps={Step()} />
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
