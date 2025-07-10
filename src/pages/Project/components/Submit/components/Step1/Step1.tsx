import { FC, useCallback } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router-dom'
import {
  ADD_CHANNEL_MODAL,
  AddChannelModal,
} from '@/features/Modals/ConnectModal/AddChannelModal'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { createProposal, updateProposalChannel } from '@/shared/api'
import { IChannel } from '@/shared/api/types'
import TestAvatar from '@/shared/assets/images/test-avatar.png'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { Button } from '@/shared/ui/Button/Button'
import { ProjectSelect } from '@/shared/ui/ProjectSelect/ProjectSelect'
import s from './Step1.module.scss'

interface Step1Props {
  channels: IChannel[]
  selectedChannel: IChannel | null
  onChannelSelect: (channel: IChannel) => void
  onCreate: () => void
  isTryedAgain: boolean
  proposalId?: string
}

export const Step1: FC<Step1Props> = (props) => {
  const {
    channels,
    selectedChannel,
    onChannelSelect,
    onCreate,
    isTryedAgain,
    proposalId,
  } = props

  const { t } = useTranslation(HOME_NAMESPACE)

  const { id: projectId } = useParams()

  const { user } = useUserContext()

  const { openModal } = useModalQueue()

  const { mutate: createProposalMutate, isPending: isCreatingProposal } =
    useMutation({
      mutationKey: ['createProposal'],
      mutationFn: createProposal,
      onSuccess: () => {
        onCreate()
      },
    })

  const {
    mutate: updateProposalChannelMutate,
    isPending: isUpdatingProposalChannel,
  } = useMutation({
    mutationKey: ['updateProposalChannel'],
    mutationFn: updateProposalChannel,
    onSuccess: () => {
      onCreate()
    },
  })

  const handleCreateNewChannel = () => {
    openModal(ADD_CHANNEL_MODAL)
  }

  const handleCreateProposal = useCallback(() => {
    if (!selectedChannel || !user || !projectId) {
      return
    }

    if (proposalId && isTryedAgain) {
      updateProposalChannelMutate({
        id: proposalId,
        channelId: selectedChannel._id,
      })

      return
    }

    createProposalMutate({
      projectId,
      channelId: selectedChannel._id,
      initiatorId: user?._id,
    })
  }, [
    createProposalMutate,
    isTryedAgain,
    projectId,
    proposalId,
    selectedChannel,
    updateProposalChannelMutate,
    user,
  ])

  return (
    <div className={s.step_content}>
      <h2 className={s.title}>{t('select_channel', { ns: HOME_NAMESPACE })}</h2>
      <p className={s.sub_title}>
        {t('channel_verification_description', { ns: HOME_NAMESPACE })}
      </p>
      <div className={s.projects}>
        {channels.map((channel) => (
          <ProjectSelect
            key={channel._id}
            avatar={TestAvatar}
            onClick={() => onChannelSelect(channel)}
            platform={channel.platform}
            projectName={channel.name}
            selected={channel._id === selectedChannel?._id}
            variant={true}
          />
        ))}
        <button className={s.new_channel_btn} onClick={handleCreateNewChannel}>
          {t('new_channel', { ns: HOME_NAMESPACE })}
        </button>
      </div>
      {channels.length > 0 && (
        <div className={s.btn_block}>
          <Button
            className={s.send_btn}
            isLoading={isCreatingProposal || isUpdatingProposalChannel}
            onClick={handleCreateProposal}
          >
            {t('select_channel_button', { ns: HOME_NAMESPACE })}
          </Button>
        </div>
      )}
      <AddChannelModal onAdd={onCreate} />
    </div>
  )
}
