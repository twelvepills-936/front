import { FC } from 'react'
import { useQuery } from '@tanstack/react-query'
import { viewport } from '@telegram-apps/sdk-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router-dom'
import { Submit } from '@/pages/Task/components/Submit/Submit'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { getProject } from '@/shared/api'
import { TASK_NAMESPACE } from '@/shared/constants/namespaces'
import { useBackButton } from '@/shared/hooks/useBackButton'
import { Container } from '@/shared/ui/Container/Container'
import { Loader } from '@/shared/ui/Loader/Loader'
import { MDDescriptionBlock } from '@/shared/ui/MDDescriptionBlock/MDDescriptionBlock'
import { NotVerifiedBlock } from '@/shared/ui/NotVerifiedBlock/NotVerifiedBlock'
import s from './Task.module.scss'
import Done from '../../shared/assets/icons/checkmark.svg'

export const Task: FC = () => {
  useBackButton()
  const { t } = useTranslation([TASK_NAMESPACE])

  const { id } = useParams()

  const { user } = useUserContext()

  const {
    data: projectData,
    isLoading: isProjectDataLoading,
    isSuccess: isProjectDataLoaded,
  } = useQuery({
    queryKey: ['project', id],
    queryFn: () => getProject(id!),
    enabled: !!id,
  })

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
      {isProjectDataLoaded && (
        <>
          <Container>
            <div className={s.header}>
              <div className={s.info_wrapper}>
                <h4 className={s.title}>{projectData.title}</h4>
                <div className={s.rewards_wrapper}>
                  <span className={s.reward_label}>{projectData.reward} ₽</span>
                  <span className={s.xp_label}>
                    {projectData.reward / 10} XP
                  </span>
                </div>
              </div>
              <img
                alt={projectData.title}
                className={s.icon}
                src={projectData.image}
              />
            </div>
          </Container>

          <Container>
            {!user?.verified ? (
              <NotVerifiedBlock />
            ) : (
              <Submit
                projectId={projectData._id}
                projectReward={projectData.reward}
              />
            )}
          </Container>

          {projectData?.briefing && (
            <MDDescriptionBlock
              content={projectData.briefing}
              title={t('briefing')}
            />
          )}

          {projectData.rules.length > 0 && (
            <div className={s.rules_wrapper}>
              <Container>
                <span className={s.label}>{t('rules')}</span>
              </Container>
              <div className={s.rules_list}>
                {projectData.rules.map((rule, key) => (
                  <div key={key} className={s.rule_item}>
                    <Done />{' '}
                    <span className={s.rule_item__label}>{rule.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
