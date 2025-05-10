import { FC, useCallback } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { updateProposalAttachments } from '@/shared/api'
import s from './RejectedStep.module.scss'
interface RejectedStepProps {
  message: string
  status: string
  proposalId: string
}

export const RejectedStep: FC<RejectedStepProps> = (props) => {
  const { proposalId, message, status } = props

  const { refetchUserInfo } = useUserContext()

  const { mutate: updateAttachments } = useMutation({
    mutationKey: ['updateProposalAttachments'],
    mutationFn: (attachments: string) =>
      updateProposalAttachments(proposalId, attachments),
    onSuccess: () => {
      refetchUserInfo()
    },
  })

  // const handleTryAgain = useCallback(() => {
  //   switch (status) {
  //     case 'attachments_rejected':
  //       updateAttachments('testAttachment')
  //       break
  //     default:
  //       break
  //   }
  // }, [updateAttachments, status])

  return (
    <div className={s.wrapper}>
      <div className={s.info_wrapper}>
        <h2 className={s.title}>Заявка отклонена</h2>
        <p className={s.description}>Причина: {message}</p>
      </div>
      <button className={s.try_again_button}>Try again</button>
    </div>
  )
}
