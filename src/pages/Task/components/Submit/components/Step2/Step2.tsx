import { ChangeEvent, FC, useCallback, useRef, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { cancelStep, submitStep } from '@/shared/api/tasks'
import CrossIcon from '@/shared/assets/icons/cross.svg'
import { TASK_NAMESPACE } from '@/shared/constants/namespaces'
import { Button } from '@/shared/ui/Button/Button'
import s from './Step2.module.scss'

interface Step2Props {
  proposalId: string
  deadline?: Date
  onUpdateAttachments: () => void
  taskId: string
  stepNumber: number
}

export const Step2: FC<Step2Props> = (props) => {
  const { deadline, onUpdateAttachments, taskId, stepNumber, proposalId } = props

  const { t } = useTranslation(TASK_NAMESPACE)
  const queryClient = useQueryClient()

  const [typedAttachmentsText, setTypedAttachmentsText] = useState<string>('')
  const [uploadedAttachments, setUploadedAttachments] = useState<File[]>([])

  const fileInputRef = useRef<HTMLInputElement>(null)

  // Cancel step mutation
  const { mutate: cancelStepMutation, isPending: isCancellingStep } = useMutation({
    mutationKey: ['cancelStep', taskId, stepNumber],
    mutationFn: async () => {
      console.log('Step2: Cancelling step', { taskId, stepNumber })
      return await cancelStep(taskId, stepNumber)
    },
    onSuccess: async (response) => {
      console.log('Step2: Step cancelled successfully', { response })
      queryClient.invalidateQueries({ queryKey: ['task', taskId] })
      setTimeout(() => {
        queryClient.refetchQueries({ queryKey: ['task', taskId] })
      }, 200)
      onUpdateAttachments()
    },
    onError: (error: any) => {
      console.error('Step2: Failed to cancel step', error)
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.error || 
                          error.message || 
                          'Неизвестная ошибка'
      alert(`Ошибка при отмене: ${errorMessage}`)
    },
  })

  const handleCancel = () => {
    if (!taskId || !stepNumber) {
      alert('Недостаточно данных для отмены')
      return
    }
    if (window.confirm('Вы уверены, что хотите отменить этот шаг?')) {
      cancelStepMutation()
    }
  }

  const { mutate: submitStepMutation, isPending: isUpdatingAttachments } =
    useMutation({
      mutationKey: ['submitStep', taskId, 2],
      mutationFn: (data: FormData | any) => {
        if (!taskId) {
          throw new Error('Task ID is required')
        }
        return submitStep(taskId, 2, data)
      },
      onSuccess: (data) => {
        console.log('Attachments uploaded successfully:', data)
        // Clear form after successful submission
        setTypedAttachmentsText('')
        setUploadedAttachments([])
        onUpdateAttachments()
      },
      onError: (error: any) => {
        console.error('Failed to upload attachments:', {
          message: error.message,
          response: error.response?.data,
          status: error.response?.status,
          fullError: error
        })
        const errorMessage = error.response?.data?.message || 
                            error.response?.data?.error || 
                            JSON.stringify(error.response?.data) ||
                            error.message
        alert(`Ошибка при загрузке: ${errorMessage}`)
      },
    })

  const handleSubmit = useCallback(async () => {
    console.log('Submitting attachments:', {
      text: typedAttachmentsText,
      filesCount: uploadedAttachments.length,
      files: uploadedAttachments.map(f => ({ name: f.name, size: f.size, type: f.type })),
      taskId
    })

    // If we have files, use FormData for proper file upload
    if (uploadedAttachments.length > 0) {
      const formData = new FormData()
      
      // Add description
      formData.append('description', typedAttachmentsText || '')
      
      // Add files
      uploadedAttachments.forEach((file) => {
        formData.append('files', file)
      })

      console.log('Sending FormData with files')
      submitStepMutation(formData)
    } else {
      // If no files, send JSON
      const jsonData = {
        description: typedAttachmentsText || '',
        files: []
      }
      
      console.log('Sending JSON data:', jsonData)
      submitStepMutation(jsonData)
    }
  }, [submitStepMutation, typedAttachmentsText, uploadedAttachments, taskId])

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
        accept="image/*,video/*,.pdf,.doc,.docx"
        multiple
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
          {uploadedAttachments.map((attachment, index) => (
            <div key={`${attachment.name}-${index}`} className={s.uploaded_item}>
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
      {proposalId && (
        <div style={{ marginTop: '10px' }}>
          <button
            disabled={isCancellingStep}
            onClick={handleCancel}
            type="button"
            style={{
              border: 'none',
              outline: 'none',
              background: '#ff4444',
              cursor: 'pointer',
              fontSize: '17px',
              fontWeight: 590,
              color: '#fff',
              borderRadius: '9px',
              padding: '5px 12px',
              width: 'max-content',
            }}
          >
            {isCancellingStep ? 'Отмена...' : 'Отменить шаг'}
          </button>
        </div>
      )}
    </div>
  )
}
