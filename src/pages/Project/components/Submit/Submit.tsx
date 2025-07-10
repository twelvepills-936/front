import { FC, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import classNames from 'classnames'
import { useTranslation } from 'react-i18next'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { getProposalByProjectId } from '@/shared/api'
import { IChannel } from '@/shared/api/types'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import {
  ApprovedStep,
  RejectedStep,
  Step1,
  Step2,
  Step3,
  WaitingStep,
} from './components'
import { rejected_statuses, waiting_statuses } from './constants'
import s from './Submit.module.scss'
import { StepTabs } from '../StepTabs/StepTabs'

export const SUBMIT_MODAL = 'SUBMIT_MODAL'

const useTranslatedSteps = () => {
  const { t } = useTranslation(HOME_NAMESPACE)
  return [t('steps.channel'), t('steps.integration'), t('steps.publication')]
}

const getCurrentStep = (status?: string) => {
  switch (status) {
    case 'approved':
      return 4
    case 'waiting_approval':
    case 'attachments_approved':
    case 'rejected':
      return 3
    case 'waiting_attachments_approval':
    case 'attachments_rejected':
    case 'channel_approved':
      return 2
    case 'waiting_channel_approval':
    case 'channel_rejected':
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
  const [isTryedAgain, setIsTryedAgain] = useState<boolean>(false)

  const { user: userInfo } = useUserContext()

  const translatedSteps = useTranslatedSteps()

  const { data: currentProposal, refetch: refetchProposal } = useQuery({
    queryKey: ['proposal', projectId],
    queryFn: () => getProposalByProjectId(projectId),
    enabled: !!projectId,
  })

  const [step, setStep] = useState(1)

  const handlePreviousStep = () =>
    setStep((prevStep) => Math.max(prevStep - 1, 1))

  const currentStep = useMemo(() => {
    if (!currentProposal?.status.value) {
      return 1
    }

    return getCurrentStep(currentProposal?.status.value)
  }, [currentProposal?.status.value])

  const currentStepContent = useMemo(() => {
    if (!currentProposal?.status.value) {
      return (
        <Step1
          channels={userInfo?.channels || []}
          isTryedAgain={isTryedAgain}
          onChannelSelect={setSelectedChannel}
          onCreate={refetchProposal}
          proposalId={currentProposal?._id}
          selectedChannel={selectedChannel}
        />
      )
    }

    if (currentProposal?.status.value === 'approved') {
      return <ApprovedStep />
    }

    if (waiting_statuses.includes(currentProposal?.status.value)) {
      return (
        <WaitingStep
          message={currentProposal?.status.details.join(', ') || ''}
          proposalId={currentProposal?._id}
        />
      )
    }

    if (
      rejected_statuses.includes(currentProposal?.status.value) &&
      !isTryedAgain
    ) {
      return (
        <RejectedStep
          message={currentProposal?.status.details.join(', ') || ''}
          onTryAgain={() => setIsTryedAgain(true)}
        />
      )
    }

    switch (currentStep) {
      case 2:
        return (
          <Step2
            deadline={currentProposal?.deadline}
            onUpdateAttachments={refetchProposal}
            proposalId={currentProposal?._id}
          />
        )
      case 3:
        return (
          <Step3
            deadline={currentProposal?.deadline}
            erid={currentProposal?.erid}
            onPreviousStep={handlePreviousStep}
            onPublish={refetchProposal}
            projectReward={projectReward}
            proposalId={currentProposal?._id}
            status={currentProposal?.status.value}
          />
        )
      case 1:
      default:
        return (
          <Step1
            channels={userInfo?.channels || []}
            isTryedAgain={isTryedAgain}
            onChannelSelect={setSelectedChannel}
            onCreate={refetchProposal}
            proposalId={currentProposal?._id}
            selectedChannel={selectedChannel}
          />
        )
    }
  }, [
    currentProposal,
    currentStep,
    isTryedAgain,
    projectReward,
    refetchProposal,
    selectedChannel,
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
          currentStep={currentStep}
          setCurrentStep={setStep}
          status={currentProposal?.status.value || ''}
          steps={translatedSteps}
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
