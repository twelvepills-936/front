import { useTranslation } from 'react-i18next'
import { FormSelect } from '@/features/FormSelect/FormSelect'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { User } from '@/shared/ui/User/User'
import s from './Channel.module.scss'

const OptionsType = () => {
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

export const OptionsIntereset = () => {
  const { t } = useTranslation(HOME_NAMESPACE)

  return [
    { label: t('automobiles'), value: 'Автомобили' },
    { label: t('business_marketing'), value: 'Бизнес и маркетинг' },
    { label: t('design'), value: 'Дизайн' },
    { label: t('spiritual_practices'), value: 'Духовные практики' },
    { label: t('animals'), value: 'Животные' },
    { label: t('health_medical'), value: 'Здоровье и медицина' },
    { label: t('games'), value: 'Игры' },
    { label: t('cafes_restaurants'), value: 'Кафе и рестораны' },
    { label: t('beauty_fashion'), value: 'Красота и мода' },
    { label: t('cooking'), value: 'Кулинария' },
    {
      label: t('motivation_self_development'),
      value: 'Мотивация и саморазвитие',
    },
    { label: t('science_technology'), value: 'Наука и технологии' },
    { label: t('real_estate'), value: 'Недвижимость' },
    { label: t('education'), value: 'Образование' },
    { label: t('travel'), value: 'Путешествия' },
    { label: t('psychology'), value: 'Психология' },
    { label: t('jobs_vacancies'), value: 'Работа и вакансии' },
    { label: t('handicrafts'), value: 'Рукоделие' },
    { label: t('discounts_promotions'), value: 'Скидки и акции' },
    { label: t('family_children'), value: 'Семья и дети' },
    { label: t('sports'), value: 'Спорт' },
    { label: t('construction_repair'), value: 'Строительство и ремонт' },
    { label: t('foreign_languages'), value: 'Иностранные языки' },
    { label: t('creativity'), value: 'Творчество' },
    { label: t('fitness'), value: 'Фитнес' },
    { label: t('finance_investments'), value: 'Финансы и инвестиции' },
    { label: t('jurisprudence'), value: 'Юриспруденция' },
    { label: t('it'), value: 'IT' },
    { label: t('18_plus'), value: '18+' },
  ]
}

export const OptionsLocation = () => {
  const { t } = useTranslation(HOME_NAMESPACE)

  return [
    { label: t('dubai'), value: 'Dubai' },
    { label: t('moscow'), value: 'Moscow' },
    { label: t('sankt_peterburg'), value: 'Sankt-Peterburg' },
  ]
}

export const Channel = () => {
  const { t } = useTranslation([HOME_NAMESPACE])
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
            options={OptionsIntereset()}
            placeholder={t('travel', { ns: HOME_NAMESPACE })}
          />
        </div>
        <div className={s.card}>
          <FormSelect
            label={t('location', { ns: HOME_NAMESPACE })}
            name="location"
            onChange={() => {}}
            options={OptionsLocation()}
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
