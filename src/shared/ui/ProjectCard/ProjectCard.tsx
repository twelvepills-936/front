import { FC, useMemo } from 'react'
import { useMutation } from '@tanstack/react-query'
import { popup, useLaunchParams } from '@telegram-apps/sdk-react'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { saveProject, unSaveProject } from '@/shared/api'
import { IProject } from '@/shared/api/types'
import CalendarIcon from '@/shared/assets/icons/calendar.svg'
import EnergyIcon from '@/shared/assets/icons/energy.svg'
import NotSaved from '@/shared/assets/icons/not-saved.svg'
import Saved from '@/shared/assets/icons/saved.svg'
import Share from '@/shared/assets/icons/shared.svg'
import UsersIcon from '@/shared/assets/icons/users.svg'
import TestIcon from '@/shared/assets/images/test-project-icon.webp'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { AppRoutes } from '@/shared/constants/routes'
import { useClipboard } from '@/shared/hooks/useClipboard'
import s from './ProjectCard.module.scss'

export const ProjectCard: FC<IProject> = (props) => {
  const {
    description,
    title,
    reward,
    _id,
    image,
    subscribers,
    deadline,
    promoted,
  } = props

  const navigate = useNavigate()
  const launchParams = useLaunchParams()
  const { copyToClipboard } = useClipboard()
  const { t } = useTranslation(HOME_NAMESPACE)

  const { user, refetchUserInfo } = useUserContext()

  const isProjectSaved = useMemo(() => {
    if (!user) {
      return false
    }

    return user.saved_projects.some((savedProject) => savedProject._id === _id)
  }, [_id, user])

  const { mutate: saveCurrentProject } = useMutation({
    mutationKey: ['saveProject', _id],
    mutationFn: () => saveProject(_id),
    onSuccess: () => {
      alert('Project successfully saved!')

      refetchUserInfo()
    },
  })

  const { mutate: unSaveCurrentProject } = useMutation({
    mutationKey: ['unSaveProject', _id],
    mutationFn: () => unSaveProject(_id),
    onSuccess: () => {
      alert('Project successfully unsaved!')

      refetchUserInfo()
    },
  })

  const handleSaveClick = () => {
    if (isProjectSaved) {
      unSaveCurrentProject()

      return
    }

    saveCurrentProject()
  }

  const handleCopyReferralLinkClick = () => {
    const decodedShareCode = btoa(`projectId|${_id}`)

    const referralLink =
      import.meta.env.VITE_TG_APP_LINK + `?startapp=${decodedShareCode}`

    const isMobile =
      launchParams?.platform === 'ios' || launchParams?.platform === 'android'

    if (isMobile && navigator?.share) {
      navigator.share({
        title: 'FaceBase Referral!',
        text: t('referralLink'),
        url: referralLink,
      })

      return
    }

    copyToClipboard(referralLink, () =>
      popup.open({
        title: 'Success!',
        message: t('successCopy'),
      })
    )
  }

  return (
    <div
      className={s.wrapper}
      onClick={() => navigate(AppRoutes.Project.replace(':id', _id))}
    >
      <div className={s.header}>
        <div className={s.left_block}>
          <span className={s.title}>{title}</span>
        </div>
        <div className={s.icon}>
          <img
            alt="icon"
            height={48}
            src={image ? image : TestIcon}
            width={48}
          />
        </div>
      </div>
      <div className={s.description}>{description}</div>
      <div className={s.line} />
      <div className={s.info_block}>
        {promoted && (
          <div className={s.achievement}>
            <EnergyIcon /> {t('top_promoted')}
          </div>
        )}
        <div className={s.info_item}>
          <span>
            <UsersIcon /> {subscribers}
          </span>
        </div>
        <div className={s.info_item}>
          <CalendarIcon /> {dayjs(deadline).format('DD.MM.YYYY')}
        </div>
        {/* <div className={s.info_item}>
          <TgMiniIcon /> Telegram
        </div> */}
      </div>
      <div className={s.footer_block}>
        <span className={s.price}>{reward} ₽</span>
        <div className={s.saved}>
          <div
            onClick={(e) => {
              e.stopPropagation()

              handleCopyReferralLinkClick()
            }}
          >
            <Share />
          </div>
          <div
            onClick={(e) => {
              e.stopPropagation()

              handleSaveClick()
            }}
          >
            {isProjectSaved ? <Saved /> : <NotSaved />}
          </div>
        </div>
      </div>
    </div>
  )
}
