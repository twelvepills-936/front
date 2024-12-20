import { FC, useState } from 'react'
import { initData, useSignal } from '@telegram-apps/sdk-react'
import { useNavigate } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import FaceBaseIcon from '@/shared/assets/icons/face-base-icon.svg'
import PluseIcon from '@/shared/assets/icons/pluse-icon.svg'
import RightArrow from '@/shared/assets/icons/right-arrow.svg'
import SettingsIcon from '@/shared/assets/icons/settings.svg'
import UpArrow from '@/shared/assets/icons/up-arrow.svg'
import TestIcon from '@/shared/assets/images/test-project-icon.png'
import { AppRoutes } from '@/shared/constants/routes'
import { Container } from '@/shared/ui/Container/Container'
import { ProjectCard } from '@/shared/ui/ProjectCard/ProjectCard'
import { SortType } from '@/shared/ui/SortType/SortType'
import { StoriesUI } from '@/shared/ui/StoriesUI/StoriesUI'
import CloseIcon from '@images/icons/close.svg'
import s from './Home.module.scss'
import 'swiper/css'
import { PROJECT_MOCK, STORIES_MOCK } from './mock'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { useTranslation } from 'react-i18next'

export const Home: FC = () => {
  const navigte = useNavigate()

  const [activeStatusTab, setActiveStatusTab] = useState<
    'Explore' | 'Submitted'
  >('Explore')

  const [activeAllTab, setActiveAllTab] = useState<'All' | 'Saved'>('All')

  const [selectedTheme, setSelectedTheme] = useState<string | null>(null)

  const [selectedLocation, setSelectedLocation] = useState<string | null>(null)

  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null)

  const [selectedSort, setSelectedSort] = useState<string | null>(null)

  const initDataState = useSignal(initData.state)

  const handleStatusTabClick = (tab: 'Explore' | 'Submitted') => {
    setActiveStatusTab(tab)
  }

  const handleAllTabClick = (tab: 'All' | 'Saved') => {
    setActiveAllTab(tab)
  }
  const handleSubmitProject = () => {
    const url = 'https://basebot.webflow.io/account/form'
    window.open(url, '_blank')
  }

  const filteredProjects = PROJECT_MOCK.filter((project) =>
    activeAllTab === 'All' ? true : project.isSaved
  )
  const { t } = useTranslation([HOME_NAMESPACE])

  const resetTheme = () => setSelectedTheme(null)
  const resetLocation = () => setSelectedLocation(null)
  const resetPlatform = () => setSelectedPlatform(null)
  const resetSort = () => setSelectedSort(null)

  const storiesData = STORIES_MOCK()

  return (
    <div className={s.wrapper}>
      <Swiper
        className={s.stories_wrapper}
        slidesPerView={3.7}
        style={{ paddingLeft: 16, paddingTop: 26 }}
      >
        {storiesData.map((item) => (
          <SwiperSlide key={item.id} style={{ width: '33%' }}>
            <StoriesUI storiesData={item} />
          </SwiperSlide>
        ))}
      </Swiper>
      <Container>
        <div className={s.activity_block}>
          <div className={s.profile_block}>
            <div className={s.info}>
              {initDataState?.user?.photoUrl ? (
                <img
                  alt="avatar"
                  height={48}
                  onClick={() => navigte(AppRoutes.Profile)}
                  src={initDataState?.user?.photoUrl}
                  width={48}
                />
              ) : (
                <div
                  className={s.default_avatar}
                  onClick={() => navigte(AppRoutes.Profile)}
                >
                  <FaceBaseIcon />
                </div>
              )}

              <div
                className={s.left_block}
                onClick={() => navigte(AppRoutes.Profile)}
              >
                <span className={s.name}>
                  <span> {initDataState?.user?.firstName}</span>
                  <span>{initDataState?.user?.lastName}</span>
                  <span className={s.right_arrow}>
                    <RightArrow />
                  </span>
                </span>
                <span className={s.channel_count}>
                  3 {t('channels', { ns: HOME_NAMESPACE })}
                </span>
              </div>
            </div>
            <div
              className={s.settings_icon}
              onClick={() => navigte('settings')}
            >
              <SettingsIcon />
            </div>
          </div>
          <div className={s.activity_items}>
            <div className={s.left_items}>
              <div
                className={s.invite_block}
                onClick={() => navigte(AppRoutes.Referral)}
              >
                <span className={s.invite_block_text}>12 referrals</span>
                <span>Invite friends</span>
                <div className={s.up_arrow}>
                  <UpArrow />
                </div>
              </div>
              <div
                className={s.money}
                onClick={() => navigte(AppRoutes.Wallet)}
              >
                <span className={s.usdt_count}>104 USDT</span>
                <span>Earn money</span>
                <div className={s.up_arrow}>
                  <UpArrow />
                </div>
              </div>
            </div>
            <div className={s.submit_project} onClick={handleSubmitProject}>
              <span className={s.submit_text_title}>Submit project</span>
              <span className={s.submit_text_sub_title}>Fill the form</span>
              <div className={s.pluse_icon}>
                <PluseIcon />
              </div>
            </div>
          </div>
          <div className={s.filters}>
            <div className={s.filter_status}>
              <p
                className={
                  activeStatusTab === 'Explore' ? s.active : s.inactive
                }
                onClick={() => handleStatusTabClick('Explore')}
              >
                Explore
              </p>
              <p
                className={
                  activeStatusTab === 'Submitted' ? s.active : s.inactive
                }
                onClick={() => handleStatusTabClick('Submitted')}
              >
                Submitted
              </p>
            </div>

            {activeStatusTab === 'Explore' && (
              <>
                <div className={s.filter_all}>
                  <p
                    className={activeAllTab === 'All' ? s.active : s.inactive}
                    onClick={() => handleAllTabClick('All')}
                  >
                    All
                  </p>
                  <p
                    className={activeAllTab === 'Saved' ? s.active : s.inactive}
                    onClick={() => handleAllTabClick('Saved')}
                  >
                    Saved
                  </p>
                </div>

                <div className={s.filter_selects}>
                  <div className={s.filter_select}>
                    <SortType
                      activeOption={selectedTheme || 'Theme'}
                      onChange={(value) => setSelectedTheme(value)}
                      options={[
                        'Автомобили',
                        'Бизнес и маркетинг',
                        'Дизайн',
                        'Духовные практики',
                        'Животные',
                        'Здоровье и медицина',
                        'Игры',
                        'Кафе и рестораны',
                        'Красота и мода',
                        'Кулинария',
                        'Мотивация и саморазвитие',
                        'Наука и технологии',
                        'Недвижимость',
                        'Образование',
                        'Путешествия',
                        'Психология',
                        'Работа и вакансии',
                        'Рукоделие',
                        'Скидки и акции',
                        'Семья и дети',
                        'Спорт',
                        'Строительство и ремонт',
                        'Иностранные языки',
                        'Творчество',
                        'Фитнес',
                        'Финансы и инвестиции',
                        'Юриспруденция',
                        'IT',
                        '18+',
                      ]}
                    />
                    <SortType
                      activeOption={selectedLocation || 'Location'}
                      onChange={(value) => setSelectedLocation(value)}
                      options={['Dubai', 'Moscow', 'Sankt-Peterburg']}
                    />
                    <SortType
                      activeOption={selectedPlatform || 'Platform'}
                      onChange={(value) => setSelectedPlatform(value)}
                      options={[
                        'Telegram',
                        'Instagram',
                        'Facebook',
                        'TikTok',
                        'Twitch',
                        'ВКонтакте',
                        'Rutube',
                        'X',
                        'YouTube',
                        'Dzen',
                        'LinkedIn',
                      ]}
                    />
                  </div>
                  <SortType
                    activeOption={selectedSort || 'Sort'}
                    onChange={(value) => setSelectedSort(value)}
                    options={['Sort']}
                  />
                </div>
                <div className={s.selected_values}>
                  {selectedTheme && (
                    <div className={s.selected_item} onClick={resetTheme}>
                      <span>{selectedTheme}</span>
                      <CloseIcon />
                    </div>
                  )}
                  {selectedLocation && (
                    <div className={s.selected_item} onClick={resetLocation}>
                      <span>{selectedLocation}</span>
                      <CloseIcon />
                    </div>
                  )}
                  {selectedPlatform && (
                    <div className={s.selected_item} onClick={resetPlatform}>
                      <span>{selectedPlatform}</span>
                      <CloseIcon />
                    </div>
                  )}
                  {selectedSort && (
                    <div className={s.selected_item} onClick={resetSort}>
                      <span>{selectedSort}</span>
                      <CloseIcon />
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </Container>
      <Container>
        {activeStatusTab === 'Explore' && (
          <div style={{ paddingTop: 20 }}>
            {filteredProjects.map(
              (
                {
                  name,
                  isSaved,
                  price,
                  promoted,
                  icon,
                  date,
                  description,
                  views,
                },
                idx
              ) => (
                <ProjectCard
                  key={idx}
                  date={date}
                  description={description}
                  icon={icon}
                  isSaved={isSaved}
                  name={name}
                  price={price}
                  promoted={promoted}
                  views={views}
                />
              )
            )}
          </div>
        )}
      </Container>
      {activeStatusTab === 'Submitted' && (
        <div className={s.submitted}>
          <div>
            <p className={s.submitted_header}>WAITING</p>
            <div className={s.submitted_wrapper}>
              <img alt="icon" height={48} src={TestIcon} />
              <p>Webflow Challenge</p>
            </div>
          </div>
          <div>
            <p className={s.submitted_header}>APPROVED</p>
            <div className={s.submitted_form}></div>
          </div>
          <div>
            <p className={s.submitted_header}>DECLINED</p>
            <div className={s.submitted_form}></div>
          </div>
        </div>
      )}
    </div>
  )
}
