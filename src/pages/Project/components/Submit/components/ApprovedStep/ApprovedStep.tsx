import { FC } from 'react'
import s from './ApprovedStep.module.scss'

export const ApprovedStep: FC = () => {
  return (
    <div className={s.wrapper}>
      <div className={s.info_wrapper}>
        <h2 className={s.title}>Публикация одобрена</h2>
        <p className={s.description}>Сохраняйте публикацию в течение 30 дней</p>
      </div>
      <span className={s.briefing}>
        Менеджер свяжется с вами по окончанию срока интеграции для подверждения
        удаления публикации, подписания акта сдачи работ и начисления
        вознаграждения
      </span>
    </div>
  )
}
