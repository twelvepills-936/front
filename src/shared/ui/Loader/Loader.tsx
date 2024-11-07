import LoaderIcon from '@images/icons/loader.svg'
import s from './Loader.module.scss'

export const Loader = () => {
  return (
    <div className={s.wrapper}>
      <LoaderIcon />
    </div>
  )
}
