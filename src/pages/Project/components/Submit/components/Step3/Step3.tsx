import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import Cancel from '@/shared/assets/icons/cancel.svg'
import Ton from '@/shared/assets/icons/ton.svg'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { Button } from '@/shared/ui/Button/Button'
import { Loader } from '@/shared/ui/Loader/Loader'
import s from './Step3.module.scss'

interface Step3Props {
  status: string
  projectReward: number
  onPreviousStep: () => void
  onNextStep: () => void
}

export const Step3: FC<Step3Props> = (props) => {
  const { status, projectReward, onPreviousStep, onNextStep } = props

  const { t } = useTranslation(HOME_NAMESPACE)

  return (
    <div className={s.step_content}>
      <div className={s.info_wrapper}>
        <h2 className={s.title}>Выполни публикацию</h2>
        <p className={s.sub_title}>
          И размести Erid в конце текстового и медиа содержимого интеграции
        </p>
      </div>
      <div className={s.erid_wrapper}>
        <div className={s.erid_block}>1239EJMASELM</div>
        <button className={s.erid_btn}>Скопировать</button>
      </div>
      <div className={s.btn_block}>
        <Button className={s.try_btn} onClick={onNextStep}>
          Уведомить о публикации
        </Button>
        <span className={s.deadline_message}>
          Выполни текущий этап задания до 10.05.25
        </span>
      </div>
    </div>
  )
}
