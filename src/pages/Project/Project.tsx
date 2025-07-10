import { FC, useMemo } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { retrieveLaunchParams, viewport } from '@telegram-apps/sdk-react'
import dayjs from 'dayjs'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router-dom'
import { Markdown } from '@/features/Markdown/Markdown'
import { Submit } from '@/pages/Project/components/Submit/Submit'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { getProject, saveProject, unSaveProject } from '@/shared/api'
import EnergyIcon from '@/shared/assets/icons/energy.svg'
import NotSaved from '@/shared/assets/icons/not-saved.svg'
import Saved from '@/shared/assets/icons/saved.svg'
import Share from '@/shared/assets/icons/shared.svg'
import TestIcon from '@/shared/assets/images/test-project-icon.webp'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { useClipboard } from '@/shared/hooks/useClipboard'
import BackButton from '@/shared/ui/BackButton/BackButton'
import { Container } from '@/shared/ui/Container/Container'
import { Loader } from '@/shared/ui/Loader/Loader'
import { NotVerifiedBlock } from '@/shared/ui/NotVerifiedBlock/NotVerifiedBlock'
import s from './Project.module.scss'
import Done from '../../shared/assets/icons/checkmark.svg'

export const Project: FC = () => {
  const { t } = useTranslation([HOME_NAMESPACE])

  const { id } = useParams()

  // const [isSaved, setIsSaved] = useState<boolean>(false)

  const { platform } = retrieveLaunchParams()

  const { copyToClipboard } = useClipboard()

  const { user, refetchUserInfo } = useUserContext()

  const {
    data: projectData,
    isLoading: isProjectDataLoading,
    isSuccess: isProjectDataLoaded,
  } = useQuery({
    queryKey: ['project', id],
    queryFn: () => getProject(id!),
    enabled: !!id,
  })

  const isProjectSaved = useMemo(() => {
    if (!user) {
      return false
    }

    return user.saved_projects.some((savedProject) => savedProject._id === id)
  }, [id, user])

  const { mutate: saveCurrentProject } = useMutation({
    mutationKey: ['saveProject'],
    mutationFn: () => saveProject(id!),
    onSuccess: () => {
      alert('Project successfully saved!')

      refetchUserInfo()
    },
  })

  const { mutate: unSaveCurrentProject } = useMutation({
    mutationKey: ['unSaveProject'],
    mutationFn: () => unSaveProject(id!),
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

  const handleShareClick = () => {
    const isMobile = platform === 'ios' || platform === 'android'

    const decodedShareCode = btoa(`projectId|${id}`)

    const referralLink =
      import.meta.env.VITE_TG_APP_LINK + `?startapp=${decodedShareCode}`

    if (isMobile && navigator?.share) {
      navigator.share({
        title: 'Get your new ad project with FaceBase!',
        url: referralLink,
      })

      return
    }

    copyToClipboard(referralLink, () =>
      alert('You have been successfully copied your FaceBase referral link!')
    )
  }

  return (
    <div
      className={`${s.wrapper} ${viewport.isFullscreen() ? s.full_screen : ''}`}
    >
      <AnimatePresence>
        {isProjectDataLoading && (
          <motion.div
            animate={{ opacity: 1 }}
            className={s.loader_wrapper}
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
          >
            <Loader />
          </motion.div>
        )}
      </AnimatePresence>
      <BackButton />
      {isProjectDataLoaded && (
        <div className={s.bg}>
          <Container>
            <div className={s.top}>
              <div className={s.saved} onClick={handleSaveClick}>
                {isProjectSaved ? <Saved /> : <NotSaved />}
              </div>
              <div></div>
              <div className={s.shared} onClick={handleShareClick}>
                <Share />
              </div>
            </div>
            <div className={s.header}>
              <img
                alt="icon-project"
                className={s.icon}
                src={projectData?.image ? projectData?.image : TestIcon}
              />
              <div className={s.achievements}>
                {projectData?.promoted && (
                  <div className={s.achievement}>
                    <EnergyIcon /> {t('top', { ns: HOME_NAMESPACE })}
                  </div>
                )}
              </div>
              <span className={s.title}>{projectData.title}</span>
            </div>
            <div className={s.description_block}>
              <span className={s.description}>{projectData.description}</span>
              <span className={s.title}>{projectData.reward}₽</span>
            </div>
          </Container>

          <Container>
            <div className={s.block_wrapper}>
              <h4 className={s.block_title}>Заявка</h4>
              {!user?.verified ? (
                <NotVerifiedBlock />
              ) : (
                <Submit
                  projectId={projectData._id}
                  projectReward={projectData.reward}
                />
              )}
            </div>
          </Container>
          <div className={s.info}>
            {projectData?.briefing && (
              <>
                <div className={s.info_header}>
                  {t('briefing', { ns: HOME_NAMESPACE })}
                </div>
                <div className={s.info_contents}>
                  <div className={s.info_content}>
                    <Markdown content={projectData.briefing} />
                  </div>
                </div>
              </>
            )}

            {projectData.rules.length > 0 && (
              <>
                <div className={s.info_header}>
                  {t('rules', { ns: HOME_NAMESPACE })}
                </div>
                <div className={s.info_rules}>
                  {projectData.rules.map((rule, key) => (
                    <div key={key} className={s.info_rule}>
                      <Done />
                      <p className={s.info_rule_text}>{rule.text}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
            <div className={s.info_header}>
              {t('requirements', { ns: HOME_NAMESPACE })}
            </div>
            <div className={s.info_contents}>
              {projectData.location && (
                <div className={s.info_content}>
                  <p className={s.info_content_label}>
                    {' '}
                    {t('location', { ns: HOME_NAMESPACE })}
                  </p>
                  <p className={s.info_content_result}>
                    {projectData.location}
                  </p>
                </div>
              )}

              {projectData.theme && (
                <div className={s.info_content}>
                  <p className={s.info_content_label}>
                    {t('theme', { ns: HOME_NAMESPACE })}
                  </p>
                  <p className={s.info_content_result}>{projectData.theme}</p>
                </div>
              )}

              {projectData.platform && (
                <div className={s.info_content}>
                  <p className={s.info_content_label}>
                    {t('platform', { ns: HOME_NAMESPACE })}
                  </p>
                  <p className={s.info_content_result}>
                    {projectData.platform}
                  </p>
                </div>
              )}

              {projectData.subscribers && (
                <div className={s.info_content}>
                  <p className={s.info_content_label}>
                    {' '}
                    {t('subscribers', { ns: HOME_NAMESPACE })}
                  </p>
                  <p className={s.info_content_result}>
                    {projectData.subscribers}
                  </p>
                </div>
              )}

              {projectData.reward && (
                <div className={s.info_content}>
                  <p className={s.info_content_label}>
                    {' '}
                    {t('reward', { ns: HOME_NAMESPACE })}
                  </p>
                  <p className={s.info_content_result}>
                    {projectData.reward} RUB
                  </p>
                </div>
              )}

              {projectData.deadline && (
                <div className={s.info_content}>
                  <p className={s.info_content_label}>
                    {t('deadline', { ns: HOME_NAMESPACE })}
                  </p>
                  <p className={s.info_content_result}>
                    {dayjs(projectData.deadline).format('DD.MM.YYYY')}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
