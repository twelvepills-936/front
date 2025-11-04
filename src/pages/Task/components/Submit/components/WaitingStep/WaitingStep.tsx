import { FC } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { cancelProposalStep } from '@/shared/api'
import { TASK_NAMESPACE } from '@/shared/constants/namespaces'
import s from './WaitingStep.module.scss'

type WaitingStepProps = {
  message: string
  proposalId: string
}

export const WaitingStep: FC<WaitingStepProps> = (props) => {
  const { message, proposalId } = props
  const { t } = useTranslation(TASK_NAMESPACE)

  const { refetchUserInfo } = useUserContext()

  const { mutate: cancel, isPending: isCancellingProposalStep } = useMutation({
    mutationKey: ['cancelProposalStep'],
    mutationFn: cancelProposalStep,
    onSuccess: () => {
      refetchUserInfo()
    },
  })

  return (
    <div className={s.wrapper}>
      <div className={s.info_wrapper}>
        <span className={s.title}>{t('waitingStep.title')}</span>
        <span className={s.description}>{message}</span>
      </div>
      <button
        className={s.cancel_button}
        disabled={isCancellingProposalStep}
        onClick={() => cancel(proposalId)}
      >
        {isCancellingProposalStep ? t('waitingStep.cancelling') : t('waitingStep.cancel')}
      </button>
    </div>
  )
}
