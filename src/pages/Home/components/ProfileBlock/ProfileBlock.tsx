import { FC } from 'react'
import { popup, retrieveLaunchParams, openLink } from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import FaceBaseIcon from '@/shared/assets/icons/face-base-icon.svg'
import NotVerifiedIcon from '@/shared/assets/icons/not-verified.svg'
import VerifiedIcon from '@/shared/assets/icons/verified.svg'
import { faceBaseVerificationLink } from '@/shared/constants'
import { HOME_NAMESPACE, COMMON_NAMESPACE } from '@/shared/constants/namespaces'
import { AppRoutes } from '@/shared/constants/routes'
import { sendMetrikaGoal, MetrikaGoals } from '@/shared/utils/metrika'
import s from './ProfileBlock.module.scss'

export const ProfileBlock: FC = () => {
  const navigate = useNavigate()
  const { t } = useTranslation([HOME_NAMESPACE, COMMON_NAMESPACE])
  const { initData } = retrieveLaunchParams()
  const { user: userInfo } = useUserContext()

  const handleNotVerifiedClick = () => {
    sendMetrikaGoal(MetrikaGoals.VERIFICATION_CLICK)
    popup
      .open({
        title: t('verification.account.title', { ns: COMMON_NAMESPACE }),
        message: t('verification.account.message', { ns: COMMON_NAMESPACE }),
        buttons: [
          {
            text: t('verification.account.submitButton', {
              ns: COMMON_NAMESPACE,
            }),
            type: 'default',
          },
        ],
      })
      .then((result) => {
        if (result !== null) {
          sendMetrikaGoal(MetrikaGoals.VERIFICATION_CLICK)
          openLink(faceBaseVerificationLink)
        }
      })
  }

  return (
    <div className={s.profile_block}>
      <div className={s.info}>
        {initData?.user?.photoUrl ? (
          <img
            alt="avatar"
            height={48}
            src={initData?.user?.photoUrl}
            width={48}
          />
        ) : (
          <div
            className={s.default_avatar}
            onClick={() => navigate(AppRoutes.Channels)}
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
            {userInfo?.verified ? (
              <VerifiedIcon />
            ) : (
              <div onClick={handleNotVerifiedClick}>
                <NotVerifiedIcon />
              </div>
            )}
          </div>
          <span
            className={s.channels_bage}
            onClick={() => navigate(AppRoutes.Channels)}
          >
            {t('common.channelSingle', { ns: COMMON_NAMESPACE })} ›
          </span>
        </div>
      </div>
    </div>
  )
}
