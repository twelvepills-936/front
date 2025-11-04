import { FC, useCallback } from 'react'
import { useMutation } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { publishProposal } from '@/shared/api'
import { TASK_NAMESPACE } from '@/shared/constants/namespaces'
import { useClipboard } from '@/shared/hooks/useClipboard'
import { Button } from '@/shared/ui/Button/Button'
import s from './Step3.module.scss'

interface Step3Props {
  status: string
  projectReward: number
  onPreviousStep: () => void
  proposalId: string
  erid?: string
  deadline?: Date
  onPublish: () => void
}

export const Step3: FC<Step3Props> = (props) => {
  const { proposalId, erid, deadline, onPublish } = props

  const { t } = useTranslation(TASK_NAMESPACE)

  const clipboard = useClipboard()

  const { mutate: publish, isPending: isPublishing } = useMutation({
    mutationKey: ['publishProposal'],
    mutationFn: () => publishProposal(proposalId),
    onSuccess: () => {
      onPublish()
    },
  })

  const handleCopyClick = () => {
    if (!erid) {
      alert(t('step3.eridNotFound'))
      return
    }

    clipboard.copyToClipboard(erid, () => alert(t('step3.eridCopied')))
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
        <div className={s.erid_block}>{erid}</div>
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
        {deadline && (
          <span className={s.deadline_message}>
            {t('step3.deadline')} {dayjs(deadline).format('DD.MM.YY')}
          </span>
        )}
      </div>
    </div>
  )
}
