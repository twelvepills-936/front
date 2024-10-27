import { FormSelect } from '@/features/FormSelect/FormSelect'
import { User } from '@/shared/ui/User/User'
import s from './Channel.module.scss'

export const Channel = () => {
  return (
    <div className={s.wrapper}>
      <div className={s.info_wrapper}>
        <User />
        <div className={s.card}>
          <FormSelect
            placeholder="Personal blog"
            label="Type"
            name="asfasf"
            onChange={() => {}}
            options={[]}
          />
        </div>
        <div className={s.card}>
          <FormSelect
            placeholder="Travel, Business"
            label="Intereset"
            name="type"
            onChange={() => {}}
            options={[]}
          />
        </div>
        <div className={s.card}>
          <FormSelect
            placeholder="Dubai"
            label="Location"
            name="type"
            onChange={() => {}}
            options={[]}
          />
        </div>
        <div className={s.card}>
          <FormSelect
            placeholder="Russian"
            label="Language"
            name="type"
            onChange={() => {}}
            options={[]}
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
