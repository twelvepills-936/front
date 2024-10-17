import { FCWithChildren } from '@/types/app'
import s from './Container.module.scss'

export const Container: FCWithChildren = (props) => {
  const { children } = props

  return <div className={s.container}>{children}</div>
}
