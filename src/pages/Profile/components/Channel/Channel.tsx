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
            label="Type"
            name="asfasf"
            onChange={() => {}}
            options={[]}
            placeholder="Personal blog"
          />
        </div>
        <div className={s.card}>
          <FormSelect
            label="Intereset"
            name="type"
            onChange={() => {}}
            options={[]}
            placeholder="Travel, Business"
          />
        </div>
        <div className={s.card}>
          <FormSelect
            label="Location"
            name="type"
            onChange={() => {}}
            options={[]}
            placeholder="Dubai"
          />
        </div>
        <div className={s.card}>
          <FormSelect
            label="Language"
            name="type"
            onChange={() => {}}
            options={[]}
            placeholder="Russian"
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
