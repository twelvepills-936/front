import { FC, useCallback, useMemo, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import classNames from 'classnames'
import { useTranslation } from 'react-i18next'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { createProposal } from '@/shared/api'
import { IChannel } from '@/shared/api/types'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { Step1, Step2, Step3 } from './components'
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

    return proposalByProjectId
  }, [projectId, userInfo])

  const [step, setStep] = useState(1)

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
    if (currentProposal?.status.value) {
      return (
        <Step3
          onNextStep={onNextStep}
          onPreviousStep={handlePreviousStep}
          projectReward={projectReward}
          status={currentProposal?.status.value}
        />
      )
    }

    if (step === 1) {
      return (
        <Step1
          channels={userInfo?.channels || []}
          onChannelSelect={setSelectedChannel}
          onNextStep={onNextStep}
          selectedChannel={selectedChannel}
        />
      )
    }

    return (
      <Step2
        onERIDChange={setTypedERID}
        onSubmit={handleSubmitPublication}
        typedERID={typedERID}
      />
    )
  }, [
    currentProposal?.status.value,
    handleSubmitPublication,
    projectReward,
    selectedChannel,
    step,
    typedERID,
    userInfo?.channels,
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
