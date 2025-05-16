import { ChangeEvent, FC, useCallback, useRef, useState } from 'react'
// import { readTextFromClipboard } from '@telegram-apps/sdk-react'
import { useMutation } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { updateProposalAttachments } from '@/shared/api'
import { UpdateProposalAttachmentsParams } from '@/shared/api/types'
import CrossIcon from '@/shared/assets/icons/cross.svg'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { Button } from '@/shared/ui/Button/Button'
import s from './Step2.module.scss'

interface Step2Props {
  proposalId: string
  deadline?: Date
}

export const Step2: FC<Step2Props> = (props) => {
  const { proposalId, deadline } = props

  const { t } = useTranslation(HOME_NAMESPACE)

  const [typedAttachmentsText, setTypedAttachmentsText] = useState<string>('')
  const [uploadedAttachments, setUploadedAttachments] = useState<File[]>([])

  const fileInputRef = useRef<HTMLInputElement>(null)

  const { refetchUserInfo } = useUserContext()

  const { mutate: updateAttachments, isPending: isUpdatingAttachments } =
    useMutation({
      mutationKey: ['updateProposalAttachments'],
      mutationFn: (attachments: UpdateProposalAttachmentsParams) =>
        updateProposalAttachments(proposalId, attachments),
      onSuccess: () => {
        refetchUserInfo()
      },
    })

  const handleSubmit = useCallback(() => {
    updateAttachments({
      text: typedAttachmentsText,
      files: uploadedAttachments,
    })
  }, [updateAttachments, typedAttachmentsText, uploadedAttachments])

  const handleFileChange = useCallback((evt: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(evt.target.files || [])
    setUploadedAttachments((prev) => [...prev, ...files])
  }, [])

  const handleDeleteAttachment = useCallback((file: File) => {
    setUploadedAttachments((prev) => prev.filter((f) => f.name !== file.name))
  }, [])

  return (
    <div className={s.step_content}>
      <div className={s.info_wrapper}>
        <h2 className={s.title}>{t('step2.title')}</h2>
        <p className={s.sub_title}>{t('step2.subtitle')}</p>
      </div>
      <div className={s.attachments_text}>
        <input
          className={s.attachments_input}
          onChange={(evt) => setTypedAttachmentsText(evt.target.value)}
          placeholder={t('step2.inputPlaceholder')}
          value={typedAttachmentsText}
        />
      </div>
      <input
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: 'none' }}
        type="file"
      />
      <div className={s.upload_wrapper}>
        <button
          className={s.upload_btn}
          onClick={() => fileInputRef.current?.click()}
        >
          {t('step2.uploadButton')}
        </button>
        <div className={s.uploaded_items_wrapper}>
          {uploadedAttachments.map((attachment) => (
            <div className={s.uploaded_item}>
              {attachment.name}
              <div onClick={() => handleDeleteAttachment(attachment)}>
                <CrossIcon />
              </div>
            </div>
          ))}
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
