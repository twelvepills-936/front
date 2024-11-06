import { FormSelect } from '@/features/FormSelect/FormSelect'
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

export const Channel = () => {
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
            options={[]}
            placeholder="Travel, Business"
          />
        </div>
        <div className={s.card}>
          <FormSelect
            label="Location"
            name="location"
            onChange={() => {}}
            options={[]}
            placeholder="Dubai"
          />
        </div>
      </div>
      <div className={s.btn_wrapper}>
        <p className={s.update}>Update</p>
        <p className={s.disconnect}>Disconnect</p>
      </div>
    </div>
  )
}
