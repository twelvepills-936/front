import { FC } from 'react'
import {
  popup,
  retrieveLaunchParams,
  openTelegramLink,
} from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import FaceBaseIcon from '@/shared/assets/icons/face-base-icon.svg'
import NotVerifiedIcon from '@/shared/assets/icons/not-verified.svg'
import VerifiedIcon from '@/shared/assets/icons/verified.svg'
import { faceBaseSupportLink } from '@/shared/constants'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { AppRoutes } from '@/shared/constants/routes'
import s from './ProfileBlock.module.scss'

const IS_VERIFIED = false

export const ProfileBlock: FC = () => {
  const navigate = useNavigate()
  const { t } = useTranslation([HOME_NAMESPACE])
  const { initData } = retrieveLaunchParams()
  const { user: userInfo } = useUserContext()

  const handleNotVerifiedClick = () => {
    popup
      .open({
        title: t('verifyAccount.title', { ns: HOME_NAMESPACE }),
        message: t('verifyAccount.message', { ns: HOME_NAMESPACE }),
        buttons: [
          {
            text: t('verifyAccount.submitButton', { ns: HOME_NAMESPACE }),
            type: 'default',
          },
        ],
      })
      .then(
        (result) => result !== null && openTelegramLink(faceBaseSupportLink)
      )
  }

  return (
    <div className={s.profile_block}>
      <div className={s.info}>
        {initData?.user?.photoUrl ? (
          <img
            alt="avatar"
            height={48}
            onClick={() => navigate(AppRoutes.Profile)}
            src={initData?.user?.photoUrl}
            width={48}
          />
        ) : (
          <div
            className={s.default_avatar}
            onClick={() => navigate(AppRoutes.Profile)}
          >
            <FaceBaseIcon />
          </div>
        )}

        <div className={s.left_block}>
          <div className={s.flex_wrapper}>
            <span className={s.name}>
              <span> {initData?.user?.firstName}</span>
              <span>{initData?.user?.lastName}</span>
            </span>
            {IS_VERIFIED ? (
              <VerifiedIcon />
            ) : (
              <div onClick={handleNotVerifiedClick}>
                <NotVerifiedIcon />
              </div>
            )}
          </div>
          <span className={s.channel_count}>@{userInfo?.username}</span>
        </div>
      </div>
    </div>
  )
}
