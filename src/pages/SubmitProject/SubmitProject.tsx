import { FC, useCallback, useMemo } from 'react'
import {
  SUBMIT_MODAL,
  SubmitModal,
} from '@/features/Modals/SubmitModal/SubmitModal'
import { useModalQueue } from '@/providers/ModalsQueueProvider/ModalsQueueProvider'
import Done from '@/shared/assets/icons/Done.svg'
import EnergyIcon from '@/shared/assets/icons/energy.svg'
import NotSaved from '@/shared/assets/icons/not-saved.svg'
import RefLinkIcon from '@/shared/assets/icons/ref_link_btn.svg'
import Saved from '@/shared/assets/icons/saved.svg'
import Share from '@/shared/assets/icons/shared.svg'
import TgMiniIcon from '@/shared/assets/icons/tg-mini.svg'
import VerifiedIcon from '@/shared/assets/icons/verified.svg'
import TestIcon from '@/shared/assets/images/test-project-icon.png'
import BackButton from '@/shared/ui/BackButton/BackButton'
import { Button } from '@/shared/ui/Button/Button'
import { Container } from '@/shared/ui/Container/Container'
import MainButton from '@/shared/ui/MainButton/MainButton'
import s from './SubmitProject.module.scss'

type SubmitProjectProps = {
  isSaved?: boolean
  promoted?: boolean
  verified?: boolean
  icon?: string
  name?: string
  description?: string
  price?: number
}

export const SubmitProject: FC<SubmitProjectProps> = (props) => {
  const {
    isSaved = true,
    promoted = true,
    verified = true,
    price = 20,
    name = 'Webflow Challenge',
    description = 'Bonus reward challenge in which an affiliate has 30 days to create a post about using a cloneable to get started on their website building',
  } = props

  const { openModal, modalsQueue, closeModal } = useModalQueue()

  const isModalOpened = useMemo(() => {
    return modalsQueue.some(({ name }) => name === SUBMIT_MODAL)
  }, [modalsQueue])

  const handleMainButtonClick = useCallback(() => {
    if (isModalOpened) {
      closeModal(SUBMIT_MODAL)

      return
    }

    openModal(SUBMIT_MODAL)
  }, [closeModal, isModalOpened, openModal])

  return (
    <div className={s.wrapper}>
      <BackButton />
      <div className={s.bg}>
        <Container>
          <div className={s.top}>
            <div className={s.saved}>{isSaved ? <Saved /> : <NotSaved />}</div>
            <div className={s.shared}>
              <Share />
            </div>
          </div>
          <div className={s.header}>
            <img alt="icon-project" className={s.icon} src={TestIcon} />
            <div className={s.achievements}>
              {promoted && (
                <div className={s.achievement}>
                  <EnergyIcon /> Promoted
                </div>
              )}
              {verified && (
                <div className={s.achievement}>
                  <VerifiedIcon /> Verified
                </div>
              )}
            </div>
            <span className={s.title}>{name}</span>
          </div>
          <div className={s.description_block}>
            <span className={s.platform}>
              <TgMiniIcon /> Telegram
            </span>
            <span className={s.description}>{description}</span>
            <span className={s.price}>{price} USDT</span>
            <span className={s.title_rules}>Rules</span>
          </div>
        </Container>
      </div>
      <div className={s.rules_block}>
        <div className={s.rule}>
          <span className={s.checkmark}>
            <Done />
          </span>
          <span>Post must include a screenshare</span>
          <div className={s.line} />
        </div>
        <div className={s.rule}>
          <span className={s.checkmark}>
            <Done />
          </span>
          <span>Don’t delete for 10 days</span>
          <div className={s.line} />
        </div>
        <div className={s.rule}>
          <span className={s.checkmark}>
            <Done />
          </span>
          <span>
            All submissions will be checked for plagiarism and subject to the
            review of the Webflow affiliate team for approval
          </span>
          <div className={s.line} />
        </div>
        <div className={s.btn_wrapper}>
          <Button className={s.btn} onClick={() => openModal(SUBMIT_MODAL)}>
            <RefLinkIcon />
            Proposal
          </Button>
        </div>
        <MainButton
          onClick={handleMainButtonClick}
          text={isModalOpened ? 'Close' : 'Proposal'}
        />
      </div>
      <SubmitModal />
    </div>
  )
}
