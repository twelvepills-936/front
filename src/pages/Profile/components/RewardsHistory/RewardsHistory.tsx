import { FC, Fragment } from 'react'
import { Container } from '@/shared/ui/Container/Container'
import s from './RewardsHistory.module.scss'
import { REWARDS_HISTORY_LIST } from '../../mock'

export const RewardsHistory: FC = () => {
  return (
    <div className={s.wrapper}>
      <Container>
        <h4 className={s.title}>Очки опыта</h4>
      </Container>

      <div className={s.rewards_list}>
        {REWARDS_HISTORY_LIST.map(({ source, reward, date }, idx) => (
          <Fragment key={idx}>
            <div className={s.rewards_list__item}>
              <div className={s.left_side_wrapper}>
                <div className={s.mock_avatar} />
                <div className={s.info_wrapper}>
                  <h6 className={s.username_label}>{source}</h6>
                  <span className={s.place_label}>Вознаграждение</span>
                </div>
              </div>
              <div className={s.right_side_wrapper}>
                <span className={s.xp_label}>{reward} XP</span>
                <span className={s.date_label}>{date}</span>
              </div>
            </div>
            {idx !== REWARDS_HISTORY_LIST.length - 1 && (
              <div className={s.divider} />
            )}
          </Fragment>
        ))}
      </div>
    </div>
  )
}
