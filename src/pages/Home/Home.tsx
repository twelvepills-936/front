import { FC, useEffect, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { retrieveLaunchParams } from '@telegram-apps/sdk-react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { useUserContext } from '@/providers/UserProvider/UserProvider'
import { getProjects } from '@/shared/api'
import FaceBaseIcon from '@/shared/assets/icons/face-base-icon.svg'
import RightArrow from '@/shared/assets/icons/right-arrow.svg'
import SettingsIcon from '@/shared/assets/icons/settings.svg'
import TestIcon from '@/shared/assets/images/test-project-icon.png'
import { AppRoutes } from '@/shared/constants/routes'
import { Container } from '@/shared/ui/Container/Container'
import { ProjectCard } from '@/shared/ui/ProjectCard/ProjectCard'
import { SortType } from '@/shared/ui/SortType/SortType'
import { StoriesUI } from '@/shared/ui/StoriesUI/StoriesUI'
import CloseIcon from '@images/icons/close.svg'
import { InfoBlock } from './components/InfoBlock/InfoBlock'
import s from './Home.module.scss'
import 'swiper/css'
import {
  INFO_BLOCK_MOCK,
  // platformOptions,
  STORIES_MOCK,
  useOptionsInterest,
  useSortOptions,
} from './mock'
import { HOME_NAMESPACE } from '../../shared/constants/namespaces'

export const Home: FC = () => {
  const { t } = useTranslation([HOME_NAMESPACE])
  const navigate = useNavigate()

  const [activeStatusTab, setActiveStatusTab] = useState<
    'Explore' | 'Submitted'
  >('Explore')

  const [activeAllTab, setActiveAllTab] = useState<'All' | 'Saved'>('All')

  const [selectedTheme, setSelectedTheme] = useState<string | null>(null)

  const [selectedLocation, setSelectedLocation] = useState<string | null>(null)

  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null)

  const [selectedSort, setSelectedSort] = useState<string | null>(null)

  const [openSortType, setOpenSortType] = useState<string | null>(null)

  const { initData, startParam } = retrieveLaunchParams()

  const { data: projects } = useQuery({
    queryKey: [
      'projects',
      selectedLocation,
      selectedPlatform,
      selectedTheme,
      selectedSort,
    ],
    queryFn: () => {
      const sortParams = selectedSort?.split('_')

      return getProjects({
        theme: selectedTheme || undefined,
        platform: selectedPlatform || undefined,
        location: selectedLocation || undefined,
        sortBy: sortParams ? sortParams[0] : undefined,
        sortOrder: sortParams ? sortParams[1] : undefined,
      })
    },
  })

  const {
    user: userInfo,
    wallet,
    isStartParamNavigateDone,
    updateStartParamNavigateDone,
  } = useUserContext()

  useEffect(() => {
    if (startParam && !isStartParamNavigateDone) {
      const [type, value] = atob(startParam).split('|')

      if (type === 'projectId') {
        updateStartParamNavigateDone(true)

        navigate(AppRoutes.Project.replace(':id', value))
      }
    }
  }, [
    isStartParamNavigateDone,
    navigate,
    startParam,
    updateStartParamNavigateDone,
  ])

  const handleStatusTabClick = (tab: 'Explore' | 'Submitted') => {
    setActiveStatusTab(tab)
  }

  const handleAllTabClick = (tab: 'All' | 'Saved') => {
    setActiveAllTab(tab)
  }
  // const handleSubmitProject = () => {
  //   const url = 'https://basebot.webflow.io/account/form'
  //   window.open(url, '_blank')
  // }

  const sortOptions = useSortOptions()

  const optionsInterest = useOptionsInterest()

  // const optionsLocation = useOptionsLocation()

  // const filteredProjects = PROJECT_MOCK.filter((project) =>
  //   activeAllTab === 'All' ? true : project.isSaved
  // )

  const resetTheme = () => setSelectedTheme(null)

  const resetLocation = () => setSelectedLocation(null)

  const resetPlatform = () => setSelectedPlatform(null)

  const resetSort = () => setSelectedSort(null)

  const storiesData = STORIES_MOCK()

  const infoBlockData = INFO_BLOCK_MOCK(userInfo, wallet)

  const handleToggle = (sortType: string) => {
    setOpenSortType(openSortType === sortType ? null : sortType)
  }

  const selectedSortInfo = useMemo(() => {
    if (!selectedSort) {
      return null
    }

    return sortOptions.find(({ value }) => value === selectedSort)
  }, [selectedSort, sortOptions])

  return (
    <div className={s.wrapper}>
      <Swiper
        className={s.stories_wrapper}
        slidesPerView={3.5}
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
            {/* TODO: декомпозировать */}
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

              <div
                className={s.left_block}
                onClick={() => navigate(AppRoutes.Profile)}
              >
                <span className={s.name}>
                  <span> {initData?.user?.firstName}</span>
                  <span>{initData?.user?.lastName}</span>
                  <span className={s.right_arrow}>
                    <RightArrow />
                  </span>
                </span>
                <span className={s.channel_count}>
                  {userInfo?.channels.length || 0}{' '}
                  {t('channels', { ns: HOME_NAMESPACE })}
                </span>
              </div>
            </div>
            <div
              className={s.settings_icon}
              onClick={() => navigate('settings')}
            >
              <SettingsIcon />
            </div>
          </div>
          <div className={s.activity_items}>
            {infoBlockData.map((item) => (
              <InfoBlock infoBlockData={item} />
            ))}
          </div>
          <div className={s.filters}>
            <div className={s.filter_status}>
              <p
                className={
                  activeStatusTab === 'Explore' ? s.active : s.inactive
                }
                onClick={() => handleStatusTabClick('Explore')}
              >
                {t('explore', { ns: HOME_NAMESPACE })}
              </p>
              <p
                className={
                  activeStatusTab === 'Submitted' ? s.active : s.inactive
                }
                onClick={() => handleStatusTabClick('Submitted')}
              >
                {t('submitted', { ns: HOME_NAMESPACE })}
              </p>
            </div>

            {(activeStatusTab === 'Explore' ||
              activeStatusTab === t('explore', { ns: HOME_NAMESPACE })) && (
              <>
                <div className={s.filter_all}>
                  <p
                    className={activeAllTab === 'All' ? s.active : s.inactive}
                    onClick={() => handleAllTabClick('All')}
                  >
                    {t('all', { ns: HOME_NAMESPACE })}
                  </p>
                  <p
                    className={activeAllTab === 'Saved' ? s.active : s.inactive}
                    onClick={() => handleAllTabClick('Saved')}
                  >
                    {t('saved', { ns: HOME_NAMESPACE })}
                  </p>
                </div>
                {activeAllTab !== 'Saved' && (
                  <div className={s.filter_selects}>
                    <div className={s.filter_select}>
                      <SortType
                        activeOption={t(selectedTheme || 'theme', {
                          ns: HOME_NAMESPACE,
                        })}
                        isOpen={openSortType === 'theme'}
                        onChange={(value) => {
                          setSelectedTheme(value)
                          setOpenSortType(null)
                        }}
                        onToggle={() => handleToggle('theme')}
                        options={optionsInterest}
                      />
                      {/* <SortType
                      activeOption={
                        selectedLocation ||
                        t('location', { ns: HOME_NAMESPACE })
                      }
                      isOpen={openSortType === 'location'}
                      onChange={(value) => {
                        setSelectedLocation(value)
                        setOpenSortType(null)
                      }}
                      onToggle={() => handleToggle('location')}
                      options={optionsLocation}
                    /> */}
                    </div>
                    <SortType
                      activeOption={
                        selectedSortInfo?.label ||
                        t('sort', { ns: HOME_NAMESPACE })
                      }
                      isOpen={openSortType === 'sort'}
                      onChange={(value) => {
                        setSelectedSort(value)
                        setOpenSortType(null)
                      }}
                      onToggle={() => handleToggle('sort')}
                      options={sortOptions}
                    />
                  </div>
                )}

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
                  {selectedSort && selectedSortInfo && (
                    <div className={s.selected_item} onClick={resetSort}>
                      <span>{selectedSortInfo.label}</span>
                      <CloseIcon />
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </Container>
      {activeStatusTab !== 'Submitted' &&
        activeStatusTab !== t('submitted', { ns: HOME_NAMESPACE }) &&
        activeAllTab !== 'Saved' && (
          <Container>
            <div style={{ paddingTop: 20 }}>
              {projects?.map((project) => (
                <ProjectCard key={project._id} {...project} />
              ))}
            </div>
          </Container>
        )}

      {activeStatusTab !== 'Submitted' &&
        activeStatusTab !== t('submitted', { ns: HOME_NAMESPACE }) &&
        activeAllTab === 'Saved' && (
          <Container>
            <div style={{ paddingTop: 20 }}>
              {userInfo?.saved_projects.map(
                (project) =>
                  typeof project !== 'string' && (
                    <ProjectCard key={project._id} {...project} />
                  )
              )}
            </div>
          </Container>
        )}

      {(activeStatusTab === 'Submitted' ||
        activeStatusTab === t('submitted', { ns: HOME_NAMESPACE })) && (
        <div className={s.submitted}>
          <div>
            <p className={s.submitted_header}>WAITING</p>
            {userInfo?.proposaledProjects?.waiting_approval.map(
              ({ _id, title }) => (
                <div
                  key={_id}
                  className={s.submitted_wrapper}
                  onClick={() =>
                    navigate(AppRoutes.Project.replace(':id', _id))
                  }
                >
                  <img alt="icon" height={48} src={TestIcon} />
                  <p>{title}</p>
                </div>
              )
            )}
            {!userInfo?.proposaledProjects?.waiting_approval.length && (
              <div className={s.submitted_form}></div>
            )}
          </div>
          <div>
            <p className={s.submitted_header}>APPROVED</p>
            {userInfo?.proposaledProjects?.approved.map(({ _id, title }) => (
              <div
                key={_id}
                className={s.submitted_wrapper}
                onClick={() => navigate(AppRoutes.Project.replace(':id', _id))}
              >
                <img alt="icon" height={48} src={TestIcon} />
                <p>{title}</p>
              </div>
            ))}
            {!userInfo?.proposaledProjects?.approved.length && (
              <div className={s.submitted_form}></div>
            )}
          </div>
          <div>
            <p className={s.submitted_header}>DECLINED</p>
            {userInfo?.proposaledProjects?.rejected.map(({ _id, title }) => (
              <div
                key={_id}
                className={s.submitted_wrapper}
                onClick={() => navigate(AppRoutes.Project.replace(':id', _id))}
              >
                <img alt="icon" height={48} src={TestIcon} />
                <p>{title}</p>
              </div>
            ))}
            {!userInfo?.proposaledProjects?.rejected.length && (
              <div className={s.submitted_form}></div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
