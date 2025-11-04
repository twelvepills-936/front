import { FC } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { getSubmittedProposals } from '@/shared/api'
import TestIcon from '@/shared/assets/images/test-project-icon.webp'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { AppRoutes } from '@/shared/constants/routes'
import s from './SubmittedProposals.module.scss'

export const SubmittedProposals: FC = () => {
  const navigate = useNavigate()
  const { t } = useTranslation([HOME_NAMESPACE])

  const { data: submittedProposals } = useQuery({
    queryKey: ['submittedProposals'],
    queryFn: getSubmittedProposals,
    select: (data) => {
      return {
        waiting: data.filter((item) => item.status.value.includes('waiting')),
        approved: data.filter((item) => item.status.value.includes('approved')),
        rejected: data.filter((item) => item.status.value.includes('rejected')),
      }
    },
  })

  return (
    <div className={s.submitted}>
      <div>
        <p className={s.submitted_header}>
          {t('submittedProposals.waiting', { ns: HOME_NAMESPACE })}
        </p>
        {submittedProposals?.waiting.map(({ _id, projectId }) => (
          <div
            key={_id}
            className={s.submitted_wrapper}
            onClick={() =>
              navigate(AppRoutes.Task.replace(':id', projectId._id))
            }
          >
            <img alt="icon" height={48} src={TestIcon} />
            <p>{projectId.title}</p>
          </div>
        ))}
        {!submittedProposals?.waiting.length && (
          <div className={s.submitted_form}></div>
        )}
      </div>
      <div>
        <p className={s.submitted_header}>
          {t('submittedProposals.approved', { ns: HOME_NAMESPACE })}
        </p>
        {submittedProposals?.approved.map(({ _id, projectId }) => (
          <div
            key={_id}
            className={s.submitted_wrapper}
            onClick={() => navigate(AppRoutes.Task.replace(':id', _id))}
          >
            <img alt="icon" height={48} src={TestIcon} />
            <p>{projectId.title}</p>
          </div>
        ))}
        {!submittedProposals?.approved.length && (
          <div className={s.submitted_form}></div>
        )}
      </div>
      <div>
        <p className={s.submitted_header}>
          {t('submittedProposals.declined', { ns: HOME_NAMESPACE })}
        </p>
        {submittedProposals?.rejected.map(({ _id, projectId }) => (
          <div
            key={_id}
            className={s.submitted_wrapper}
            onClick={() => navigate(AppRoutes.Task.replace(':id', _id))}
          >
            <img alt="icon" height={48} src={TestIcon} />
            <p>{projectId.title}</p>
          </div>
        ))}
        {!submittedProposals?.rejected.length && (
          <div className={s.submitted_form}></div>
        )}
      </div>
    </div>
  )
}
