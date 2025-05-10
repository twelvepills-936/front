import { FC, useCallback } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { publishProposal } from '@/shared/api'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { useClipboard } from '@/shared/hooks/useClipboard'
import { Button } from '@/shared/ui/Button/Button'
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

  const { t } = useTranslation(HOME_NAMESPACE)

  const clipboard = useClipboard()
  const { refetchUserInfo } = useUserContext()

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
        <h2 className={s.title}>{t('step3.title')}</h2>
        <p className={s.sub_title}>{t('step3.subtitle')}</p>
      </div>
      <div className={s.erid_wrapper}>
        <div className={s.erid_block}>{ERID}</div>
        <button className={s.erid_btn} onClick={handleCopyClick}>
          {t('step3.copy')}
        </button>
      </div>
      <div className={s.btn_block}>
        <Button
          className={s.try_btn}
          isLoading={isPublishing}
          onClick={handleSubmit}
        >
          {t('step3.notify')}
        </Button>
        <span className={s.deadline_message}>{t('step3.deadline')}</span>
      </div>
    </div>
  )
}
