import { FC, useCallback } from 'react'
import { readTextFromClipboard } from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { Button } from '@/shared/ui/Button/Button'
import s from './Step2.module.scss'

interface Step2Props {
  typedERID: string
  onERIDChange: (erid: string) => void
  onSubmit: (erid: string) => void
}

export const Step2: FC<Step2Props> = ({
  typedERID,
  onERIDChange,
  onSubmit,
}) => {
  const { t } = useTranslation(HOME_NAMESPACE)

  const handlePasteClick = useCallback(async () => {
    const pastedText = await readTextFromClipboard()
    if (pastedText) {
      onERIDChange(pastedText)
    }
  }, [onERIDChange])

  const handleSubmit = useCallback(() => {
    if (typedERID) {
      onSubmit(typedERID)
    }
  }, [onSubmit, typedERID])

  return (
    <div className={s.step_content}>
      <h2 className={s.title}>
        2. {t('сomplete_publication', { ns: HOME_NAMESPACE })}
      </h2>
      <p className={s.sub_title}>{t('insert_erid', { ns: HOME_NAMESPACE })}</p>
      <div className={s.erid}>
        <input
          onChange={(evt) => onERIDChange(evt.target.value)}
          placeholder="ERID"
          value={typedERID}
        />
        <div className={s.erid_btn} onClick={handlePasteClick}>
          {t('paste', { ns: HOME_NAMESPACE })} ERID
        </div>
      </div>
      <div className={s.btn_block}>
        <Button className={s.submit_btn} onClick={handleSubmit}>
          {t('submit_publication', { ns: HOME_NAMESPACE })}
        </Button>
      </div>
    </div>
  )
}
