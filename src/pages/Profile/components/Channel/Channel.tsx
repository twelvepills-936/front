import { useTranslation } from 'react-i18next'
import { FormSelect } from '@/features/FormSelect/FormSelect'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { User } from '@/shared/ui/User/User'
import s from './Channel.module.scss'

const optionsType = [
  {
    label: 'Corporate blog',
    value: 'Corporate blog',
  },
  {
    label: 'Community',
    value: 'Community',
  },
  {
    label: 'Thematic blog',
    value: 'Thematic blog',
  },
  {
    label: 'Personal blog',
    value: 'Personal blog',
  },
  {
    label: 'Local blog',
    value: 'Local blog',
  },
]

const optionsIntereset = [
  { label: 'Автомобили', value: 'Автомобили' },
  { label: 'Бизнес и маркетинг', value: 'Бизнес и маркетинг' },
  { label: 'Дизайн', value: 'Дизайн' },
  { label: 'Духовные практики', value: 'Духовные практики' },
  { label: 'Животные', value: 'Животные' },
  { label: 'Здоровье и медицина', value: 'Здоровье и медицина' },
  { label: 'Игры', value: 'Игры' },
  { label: 'Кафе и рестораны', value: 'Кафе и рестораны' },
  { label: 'Красота и мода', value: 'Красота и мода' },
  { label: 'Кулинария', value: 'Кулинария' },
  { label: 'Мотивация и саморазвитие', value: 'Мотивация и саморазвитие' },
  { label: 'Наука и технологии', value: 'Наука и технологии' },
  { label: 'Недвижимость', value: 'Недвижимость' },
  { label: 'Образование', value: 'Образование' },
  { label: 'Путешествия', value: 'Путешествия' },
  { label: 'Психология', value: 'Психология' },
  { label: 'Работа и вакансии', value: 'Работа и вакансии' },
  { label: 'Рукоделие', value: 'Рукоделие' },
  { label: 'Скидки и акции', value: 'Скидки и акции' },
  { label: 'Семья и дети', value: 'Семья и дети' },
  { label: 'Спорт', value: 'Спорт' },
  { label: 'Строительство и ремонт', value: 'Строительство и ремонт' },
  { label: 'Иностранные языки', value: 'Иностранные языки' },
  { label: 'Творчество', value: 'Творчество' },
  { label: 'Фитнес', value: 'Фитнес' },
  { label: 'Финансы и инвестиции', value: 'Финансы и инвестиции' },
  { label: 'Юриспруденция', value: 'Юриспруденция' },
  { label: 'IT', value: 'IT' },
  { label: '18+', value: '18+' },
]

const optionsLocation = [
  {
    label: 'Dubai',
    value: 'Dubai',
  },
  {
    label: 'Moscow',
    value: 'Moscow',
  },
  {
    label: 'Sanktt-Peterburg',
    value: 'Sankt-Peterburg',
  },
]

export const Channel = () => {
  const { t } = useTranslation([HOME_NAMESPACE])
  return (
    <div className={s.wrapper}>
      <div className={s.info_wrapper}>
        <User />
        <div className={s.card}>
          <FormSelect
            label="Type"
            name="type_project"
            onChange={() => {}}
            options={optionsType}
            placeholder="Personal blog"
          />
        </div>
        <div className={s.card}>
          <FormSelect
            label="Intereset"
            name="Intereset"
            onChange={() => {}}
            options={optionsIntereset}
            placeholder="Travel, Business"
          />
        </div>
        <div className={s.card}>
          <FormSelect
            label="Location"
            name="location"
            onChange={() => {}}
            options={optionsLocation}
            placeholder="Dubai"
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
