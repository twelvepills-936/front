import { FC, Fragment } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppRoutes } from '@/shared/constants/routes'
import { Container } from '@/shared/ui/Container/Container'
import ChevronIcon from '@images/icons/chevron.svg'
import s from './BloggersList.module.scss'
import { LEADERBOARD_MOCK } from './mock'

export const BloggersList: FC = () => {
  const navigate = useNavigate()

  return (
    <div className={s.wrapper}>
      <Container>
        <h3 className={s.title}>ТОП-10 блогеров</h3>
      </Container>
      <div className={s.blogger_list}>
        {LEADERBOARD_MOCK.map(({ username, xp, place, id }, idx) => (
          <Fragment key={id}>
            <div
              className={s.blogger_list__item}
              onClick={() =>
                navigate(AppRoutes.Profile.replace(':id', id.toString()))
              }
            >
              <div className={s.left_side_wrapper}>
                <div className={s.mock_avatar} />
                <div className={s.info_wrapper}>
                  <h6 className={s.username_label}>{username}</h6>
                  <span className={s.place_label}>{place} место</span>
                </div>
              </div>
              <div className={s.right_side_wrapper}>
                <span className={s.xp_label}>{xp} XP</span>
                <ChevronIcon />
              </div>
            </div>
            {idx !== LEADERBOARD_MOCK.length - 1 && (
              <div className={s.divider} />
            )}
          </Fragment>
        ))}
      </div>
    </div>
  )
}
