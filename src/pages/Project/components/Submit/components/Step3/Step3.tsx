import { FC, useCallback } from 'react'
import { useMutation } from '@tanstack/react-query'
// import { useTranslation } from 'react-i18next'
// import Cancel from '@/shared/assets/icons/cancel.svg'
// import Ton from '@/shared/assets/icons/ton.svg'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { publishProposal } from '@/shared/api'
import { useClipboard } from '@/shared/hooks/useClipboard'
// import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { Button } from '@/shared/ui/Button/Button'
// import { Loader } from '@/shared/ui/Loader/Loader'
import s from './Step3.module.scss'

interface Step3Props {
  status: string
  projectReward: number
  onPreviousStep: () => void
  proposalId: string
}

const ERID = '1239EJMASELM'

export const Step3: FC<Step3Props> = (props) => {
  const { proposalId } = props

  const clipboard = useClipboard()

  const { refetchUserInfo } = useUserContext()

  // const { t } = useTranslation(HOME_NAMESPACE)

  const { mutate: publish, isPending: isPublishing } = useMutation({
    mutationKey: ['publishProposal'],
    mutationFn: () => publishProposal(proposalId),
    onSuccess: () => {
      refetchUserInfo()
    },
  })

  const handleCopyClick = () => {
    clipboard.copyToClipboard(ERID, () => alert('ERID copied'))
  }

  const handleSubmit = useCallback(() => {
    publish()
  }, [publish])

  return (
    <div className={s.step_content}>
      <div className={s.info_wrapper}>
        <h2 className={s.title}>Выполни публикацию</h2>
        <p className={s.sub_title}>
          И размести Erid в конце текстового и медиа содержимого интеграции
        </p>
      </div>
      <div className={s.erid_wrapper}>
        <div className={s.erid_block}>{ERID}</div>
        <button className={s.erid_btn} onClick={handleCopyClick}>
          Скопировать
        </button>
      </div>
      <div className={s.btn_block}>
        <Button
          className={s.try_btn}
          isLoading={isPublishing}
          onClick={handleSubmit}
        >
          Уведомить о публикации
        </Button>
        <span className={s.deadline_message}>
          Выполни текущий этап задания до 10.05.25
        </span>
      </div>
    </div>
  )
}
