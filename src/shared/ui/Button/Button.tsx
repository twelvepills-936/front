import cx from 'classnames'
import { FCWithChildren } from '@/types/app'
import s from './Button.module.scss'

type ButtonProps = {
  className?: string
  onClick?: () => void
  isDisabled?: boolean
  isLoading?: boolean
  type?: 'submit' | 'button'
  form?: string
}

export const Button: FCWithChildren<ButtonProps> = (props) => {
  const {
    className,
    onClick,
    isDisabled,
    children,
    type = 'button',
    form,
    isLoading,
  } = props

  return (
    <button
      className={cx(s.wrapper, className, {
        [s.submit]: type === 'submit',
      })}
      disabled={isDisabled || isLoading}
      form={form}
      onClick={onClick}
      type={type}
    >
      {isLoading ? 'Отправляем...' : children}
    </button>
  )
}
