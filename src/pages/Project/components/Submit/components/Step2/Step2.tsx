import { FC, useCallback } from 'react'
// import { readTextFromClipboard } from '@telegram-apps/sdk-react'
import { useMutation } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { updateProposalAttachments } from '@/shared/api'
import CrossIcon from '@/shared/assets/icons/cross.svg'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { Button } from '@/shared/ui/Button/Button'
import s from './Step2.module.scss'

interface Step2Props {
  typedERID: string
  onERIDChange: (erid: string) => void
  proposalId: string
  deadline?: Date
}

export const Step2: FC<Step2Props> = (props) => {
  const { typedERID, onERIDChange, proposalId, deadline } = props

  const { t } = useTranslation(HOME_NAMESPACE)

  const { refetchUserInfo } = useUserContext()

  const { mutate: updateAttachments, isPending: isUpdatingAttachments } =
    useMutation({
      mutationKey: ['updateProposalAttachments'],
      mutationFn: (attachments: string) =>
        updateProposalAttachments(proposalId, attachments),
      onSuccess: () => {
        refetchUserInfo()
      },
    })

  // const handlePasteClick = useCallback(async () => {
  //   const pastedText = await readTextFromClipboard()
  //   if (pastedText) {
  //     onERIDChange(pastedText)
  //   }
  // }, [onERIDChange])

  const handleSubmit = useCallback(() => {
    updateAttachments('testAttachment')
  }, [updateAttachments])

  return (
    <div className={s.step_content}>
      <div className={s.info_wrapper}>
        <h2 className={s.title}>{t('step2.title')}</h2>
        <p className={s.sub_title}>{t('step2.subtitle')}</p>
      </div>
      <div className={s.erid}>
        <input
          onChange={(evt) => onERIDChange(evt.target.value)}
          placeholder={t('step2.inputPlaceholder')}
          value={typedERID}
        />
      </div>
      <div className={s.upload_wrapper}>
        <button className={s.upload_btn}>{t('step2.uploadButton')}</button>
        <div className={s.uploaded_items_wrapper}>
          <div className={s.uploaded_item}>
            Image.png <CrossIcon />
          </div>
          <div className={s.uploaded_item}>
            Video.mp4 <CrossIcon />
          </div>
        </div>
      </div>
      <div className={s.upload_wrapper}>
        <Button
          className={s.submit_btn}
          isLoading={isUpdatingAttachments}
          onClick={handleSubmit}
        >
          {t('step2.submitButton')}
        </Button>
        {deadline && (
          <span className={s.deadline_message}>
            {t('step2.deadlineMessage')} {dayjs(deadline).format('DD.MM.YY')}
          </span>
        )}
      </div>
    </div>
  )
}
