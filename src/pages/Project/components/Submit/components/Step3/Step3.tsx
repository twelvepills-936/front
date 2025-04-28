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

export const Step3: FC<Step3Props> = ({
  status,
  projectReward,
  onPreviousStep,
  onNextStep,
}) => {
  const { t } = useTranslation(HOME_NAMESPACE)

  if (status === 'waiting_approval') {
    return (
      <div className={s.step_content}>
        <h2 className={s.title}>Waiting...</h2>
        <p className={s.sub_title}>We are checking your application</p>
        <Loader />
        <div className={s.btn_block}>
          <Button className={s.cancel_btn} onClick={onPreviousStep}>
            {t('cancel', { ns: HOME_NAMESPACE })}
          </Button>
        </div>
      </div>
    )
  }

  if (status === 'approved') {
    return (
      <div className={s.step_content}>
        <h2 className={s.title}>
          {t('approved_submission', { ns: HOME_NAMESPACE })}
        </h2>
        <p className={s.sub_title}>{t('thank_you', { ns: HOME_NAMESPACE })}!</p>
        <div className={s.reward}>
          <div className={s.reward_left}>
            <Ton />
            <div className={s.reward_info}>
              <span className={s.reward_name}>
                {t('webflow_clone', { ns: HOME_NAMESPACE })}...
              </span>
              <span className={s.reward_date}>01.01.24</span>
            </div>
          </div>
          <div className={s.reward_right}>
            <span className={s.price}>{projectReward} ₽</span>
            <span className={s.status}>
              {t('received', { ns: HOME_NAMESPACE })}
            </span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={s.step_content}>
      <h2 className={s.title}>
        {t('declined_submission', { ns: HOME_NAMESPACE })}
      </h2>
      <p className={s.sub_title}>
        {t('declined_reason', { ns: HOME_NAMESPACE })}
      </p>
      <div className={s.errors}>
        <span className={s.error}>
          <Cancel /> {t('post_missing_screenshare', { ns: HOME_NAMESPACE })}
        </span>
        <div className={s.errors_line}></div>
        <span className={s.error}>
          <Cancel /> {t('post_missing_screenshare', { ns: HOME_NAMESPACE })}
        </span>
      </div>
      <div className={s.btn_block}>
        <Button className={s.try_btn} onClick={onNextStep}>
          {t('try_again', { ns: HOME_NAMESPACE })}
        </Button>
      </div>
    </div>
  )
}
