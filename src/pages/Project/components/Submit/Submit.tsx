import { FC, useCallback, useMemo, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
// import { retrieveLaunchParams } from '@telegram-apps/sdk-react'
import classNames from 'classnames'
// import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import { useTranslation } from 'react-i18next'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { createProposal } from '@/shared/api'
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

const getCurrentStep = (status?: string) => {
  switch (status) {
    case 'waiting_approval':
      return 2
    case 'approved':
      return 4
    case 'rejected':
      return 3
    default:
      return 1
  }
}

interface SubmitProps {
  onClick?: () => void
  projectId: string
  projectReward: number
}

export const Submit: FC<SubmitProps> = (props) => {
  const { projectId, projectReward } = props

  const [selectedChannel, setSelectedChannel] = useState<IChannel | null>(null)
  const [typedERID, setTypedERID] = useState<string>('')

  const { user: userInfo, refetchUserInfo } = useUserContext()

  const currentProposal = useMemo(() => {
    if (!userInfo) {
      return null
    }

    const proposalByProjectId = userInfo?.proposals.find(
      (proposal) => proposal.projectId === projectId
    )

    console.log(proposalByProjectId)

    return proposalByProjectId
  }, [projectId, userInfo])

  const { t } = useTranslation([HOME_NAMESPACE])

  const [step, setStep] = useState(1)

  // const { initData } = retrieveLaunchParams()

  // const { closeModal } = useModalQueue()

  const onNextStep = () => setStep((prevStep) => Math.min(prevStep + 1, 4))

  const { mutate: createProposalMutate } = useMutation({
    mutationKey: ['createProposal'],
    mutationFn: createProposal,
    onSuccess: () => {
      refetchUserInfo()
    },
  })

  // console.log(userInfo)

  const handlePreviousStep = () =>
    setStep((prevStep) => Math.max(prevStep - 1, 1))

  const handleSubmitPublication = useCallback(() => {
    if (!selectedChannel || !userInfo || !typedERID) {
      return
    }

    createProposalMutate({
      projectId,
      channelId: selectedChannel._id,
      initiatorId: userInfo?._id,
      erid: typedERID,
      attachments: '',
    })
  }, [createProposalMutate, projectId, selectedChannel, typedERID, userInfo])

  const currentStepContent = useMemo(() => {
    switch (currentProposal?.status.value) {
      case 'waiting_approval':
        return (
          <div className={s.step_content}>
            <h2 className={s.title}>Waiting...</h2>
            <p className={s.sub_title}>We are checking your application</p>
            <Loader />
            <div className={s.btn_block}>
              <Button className={s.cancel_btn} onClick={handlePreviousStep}>
                {t('cancel', { ns: HOME_NAMESPACE })}
              </Button>
            </div>
          </div>
        )
      case 'approved':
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
                <span className={s.price}>{projectReward} USDT</span>
                <span className={s.status}>
                  {t('received', { ns: HOME_NAMESPACE })}
                </span>
              </div>
            </div>
          </div>
        )
      case 'rejected':
        return (
          <div className={s.step_content}>
            <h2 className={s.title}>
              2. {t('сomplete_publication', { ns: HOME_NAMESPACE })}
            </h2>
            <p className={s.sub_title}>
              {t('insert_erid', { ns: HOME_NAMESPACE })}
            </p>
            <div className={s.erid}>
              <div className={s.erid_copy}>fasfasfasf</div>
              <div className={s.erid_btn}>
                {t('pase', { ns: HOME_NAMESPACE })} ERID
              </div>
            </div>
            <div className={s.btn_block}>
              <Button className={s.submit_btn} onClick={handleNextStep}>
                {t('submit_publication', { ns: HOME_NAMESPACE })}
              </Button>
            </div>
          </div>
        )
      case 4:
        return (
          <div className={s.step_content}>
            <h2 className={s.title}>
              {t('declined_submission', { ns: HOME_NAMESPACE })}
            </h2>
            <p className={s.sub_title}>
              {t('declined_reason', { ns: HOME_NAMESPACE })}
            </p>
            <div className={s.errors}>
              <span className={s.error}>
                <Cancel />{' '}
                {t('post_missing_screenshare', { ns: HOME_NAMESPACE })}
              </span>
              <div className={s.errors_line}></div>
              <span className={s.error}>
                <Cancel />{' '}
                {t('post_missing_screenshare', { ns: HOME_NAMESPACE })}
              </span>
            </div>
            <div className={s.btn_block}>
              <Button className={s.try_btn} onClick={onNextStep}>
                {t('try_again', { ns: HOME_NAMESPACE })}
              </Button>
            </div>
          </div>
        )
      default:
        if (step === 1) {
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
                  <Button className={s.send_btn} onClick={onNextStep}>
                    {t('send_response', { ns: HOME_NAMESPACE })}
                  </Button>
                </div>
              )}
            </div>
          )
        }

        return (
          <div className={s.step_content}>
            <h2 className={s.title}>Complete publication</h2>
            <p className={s.sub_title}>Insert your ERID</p>

            <input
              onChange={(evt) => setTypedERID(evt.target.value)}
              placeholder="ERID"
              value={typedERID}
            />

            <div className={s.btn_block}>
              <Button className={s.send_btn} onClick={handleSubmitPublication}>
                Submit publication
              </Button>
            </div>
          </div>
        )
    }
  }, [
    currentProposal,
    handleSubmitPublication,
    projectReward,
    selectedChannel,
    step,
    t,
    typedERID,
    userInfo,
  ])

  return (
    <div
      className={classNames(
        s.modal,
        { [s.mini]: step === 5 },
        { [s.two_step]: step === 3 }
      )}
    >
      <div className={s.wrapper}>
        <StepTabs
          currentStep={getCurrentStep(currentProposal?.status.value)}
          setCurrentStep={setStep}
          steps={Step()}
        />
        <div className={s.content}>
          {currentStepContent}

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
