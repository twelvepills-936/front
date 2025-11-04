import { FC, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { retrieveLaunchParams, viewport } from '@telegram-apps/sdk-react'
import cx from 'classnames'
// import { AnimatePresence, motion } from 'framer-motion'
// import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router-dom'
import { getProjects } from '@/shared/api'
import NotSaved from '@/shared/assets/icons/not-saved.svg'
import Saved from '@/shared/assets/icons/saved.svg'
import Share from '@/shared/assets/icons/shared.svg'
import TestIcon from '@/shared/assets/images/test-project-icon.webp'
// import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { useBackButton } from '@/shared/hooks/useBackButton'
import { useClipboard } from '@/shared/hooks/useClipboard'
import { CAMPAIGNS_LIST } from '@/shared/mock/campaign'
import { Container } from '@/shared/ui/Container/Container'
// import { Loader } from '@/shared/ui/Loader/Loader'
import { MDDescriptionBlock } from '@/shared/ui/MDDescriptionBlock/MDDescriptionBlock'
import { TaskCard } from '@/shared/ui/TaskCard/TaskCard'
import s from './Campaign.module.scss'

const IS_CAMPAIGN_SAVED = false

export const Campaign: FC = () => {
  useBackButton()
  // const { t } = useTranslation([HOME_NAMESPACE])

  const { id } = useParams()

  // const [isSaved, setIsSaved] = useState<boolean>(false)

  const { platform } = retrieveLaunchParams()

  const { copyToClipboard } = useClipboard()

  const campaignData = useMemo(() => {
    return CAMPAIGNS_LIST.find((campaign) => campaign.id === Number(id))
  }, [id])

  //TODO: временно, пока не поменяли ручки
  const { data: projects } = useQuery({
    queryKey: ['projects'],
    queryFn: () => {
      return getProjects()
    },
  })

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
      className={cx(s.wrapper, {
        [s.full_screen]: viewport.isFullscreen(),
      })}
    >
      {/* <AnimatePresence>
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
      </AnimatePresence> */}
      {campaignData && (
        <Container>
          <div className={s.top_block}>
            <div className={s.header_actions}>
              <div className={s.shared} onClick={handleShareClick}>
                <Share />
              </div>
              <div className={s.saved} onClick={() => alert('Save click !')}>
                {IS_CAMPAIGN_SAVED ? <Saved /> : <NotSaved />}
              </div>
            </div>

            <img
              alt="campaign-image"
              className={s.campaing_image}
              src={TestIcon}
            />

            <div className={s.info_wrapper}>
              <span className={s.title}>{campaignData.title}</span>
              <span className={s.description}>{campaignData.description}</span>
            </div>

            <div className={s.tasks_wrapper}>
              {projects?.map((project) => (
                <TaskCard
                  id={project._id}
                  platform={project.platform}
                  reward={project.reward}
                  title={project.title}
                  xp_reward={project.reward / 10}
                />
              ))}
            </div>
          </div>
        </Container>
      )}

      {campaignData && (
        <MDDescriptionBlock
          content={campaignData.description}
          title="Описание"
        />
      )}
    </div>
  )
}
