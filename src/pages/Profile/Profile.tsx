import { FC } from 'react'
import { useParams } from 'react-router-dom'
import { useBackButton } from '@/shared/hooks/useBackButton'
import { Container } from '@/shared/ui/Container/Container'
import { SocialItem, RewardsHistory } from './components'
import { SOCIALS_MOCK } from './mock'
import s from './Profile.module.scss'

export const Profile: FC = () => {
  useBackButton()

  const { id } = useParams()

  return (
    <div className={s.wrapper}>
      <Container>
        <div className={s.header}>
          <div className={s.header__info}>
            <h2 className={s.header__info__title}>Иришка {id}</h2>
            <h3 className={s.header__info__xp_balance}>2400XP</h3>
          </div>
          <div className={s.header__info__mock_avatar} />
        </div>
      </Container>

      <Container>
        <div className={s.socials_wrapper}>
          {SOCIALS_MOCK.map(({ username, url, platform }) => (
            <SocialItem platform={platform} url={url} username={username} />
          ))}
        </div>
      </Container>

      <RewardsHistory />
    </div>
  )
}
