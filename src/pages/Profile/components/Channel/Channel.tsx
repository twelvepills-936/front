import { useTranslation } from 'react-i18next'
import { FormSelect } from '@/features/FormSelect/FormSelect'
import { useOptionsInterest, useOptionsLocation } from '@/pages/Home/mock'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { User } from '@/shared/ui/User/User'
import s from './Channel.module.scss'

export const OptionsType = () => {
  const { t } = useTranslation(HOME_NAMESPACE)

  return [
    {
      label: t('corporate_blog'),
      value: 'Corporate blog',
    },
    {
      label: t('community'),
      value: 'Community',
    },
    {
      label: t('thematic_blog'),
      value: 'Thematic blog',
    },
    {
      label: t('personal_blog'),
      value: 'Personal blog',
    },
    {
      label: t('local_blog'),
      value: 'Local blog',
    },
  ]
}

export const Channel = () => {
  const { t } = useTranslation([HOME_NAMESPACE])

  const optionsInterest = useOptionsInterest()

  const optionsLocation = useOptionsLocation()

  return (
    <div className={s.wrapper}>
      <div className={s.info_wrapper}>
        <User />
        <div className={s.card}>
          <FormSelect
            label={t('type', { ns: HOME_NAMESPACE })}
            name="type_project"
            onChange={() => {}}
            options={OptionsType()}
            placeholder={t('personal_blog', { ns: HOME_NAMESPACE })}
          />
        </div>
        <div className={s.card}>
          <FormSelect
            label={t('intereset', { ns: HOME_NAMESPACE })}
            name="Intereset"
            onChange={() => {}}
            options={optionsInterest}
            placeholder={t('travel', { ns: HOME_NAMESPACE })}
          />
        </div>
        <div className={s.card}>
          <FormSelect
            label={t('location', { ns: HOME_NAMESPACE })}
            name="location"
            onChange={() => {}}
            options={optionsLocation}
            placeholder={t('dubai', { ns: HOME_NAMESPACE })}
          />
        </div>
      </div>
      <div className={s.btn_wrapper}>
        <p className={s.update}>{t('update', { ns: HOME_NAMESPACE })}</p>
        <p className={s.disconnect}>
          {t('disconnect', { ns: HOME_NAMESPACE })}
        </p>
      </div>
    </div>
  )
}
