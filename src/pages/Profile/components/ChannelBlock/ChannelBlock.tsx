import { FC, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useOptionsInterest, useOptionsLocation } from '@/pages/Home/mock'
import { IChannel, UpdateChannelParams } from '@/shared/api/types'
import InstagramIcon from '@/shared/assets/icons/instagram-icon.svg'
import TelegramIcon from '@/shared/assets/icons/telegram-icon.svg'
import YoutubeIcon from '@/shared/assets/icons/youtube-icon.svg'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { SortType } from '@/shared/ui/SortType/SortType'
import s from './ChannelBlock.module.scss'

export const OptionsType = () => {
  const { t } = useTranslation(HOME_NAMESPACE)

  return [
    {
      label: t('corporate_blog'),
      value: 'Corporate blog',
    },
    {
      label: t('community'),
      value: 'Community',
    },
    {
      label: t('thematic_blog'),
      value: 'Thematic blog',
    },
    {
      label: t('personal_blog'),
      value: 'Personal blog',
    },
    {
      label: t('local_blog'),
      value: 'Local blog',
    },
  ]
}

const iconDictionary = {
  youtube: <YoutubeIcon />,
  instagram: <InstagramIcon />,
  telegram: <TelegramIcon />,
} as const

type ChannelBlockProps = IChannel & {
  onDelete: () => void
  onUpdate: (params: UpdateChannelParams) => void
}

export const ChannelBlock: FC<ChannelBlockProps> = (props) => {
  const {
    name,
    url,
    type,
    location,
    onDelete,
    interests,
    onUpdate,
    _id,
    platform,
  } = props

  const optionsInterest = useOptionsInterest()

  const optionsLocation = useOptionsLocation()

  console.log(location)

  const [selectedType, setSelectedType] = useState<string>(type)
  const [selectedLocation, setSelectedLocation] = useState(() =>
    optionsLocation.find((option) => option.value === location)
  )
  const [selectedInterest, setSelectedInterest] = useState(() =>
    optionsInterest.find((option) => option.value === interests[0])
  )

  const { t } = useTranslation([HOME_NAMESPACE])

  const [openSortType, setOpenSortType] = useState<string | null>(null)

  const handleToggle = (sortType: string) => {
    setOpenSortType(openSortType === sortType ? null : sortType)
  }

  const isFormChanged = useMemo(() => {
    switch (true) {
      case selectedType !== type:
      case selectedLocation?.value !== location:
      case JSON.stringify([selectedInterest?.value]) !==
        JSON.stringify(interests):
        return true
    }
  }, [
    interests,
    location,
    selectedInterest,
    selectedLocation,
    selectedType,
    type,
  ])

  const handleUpdateClick = () => {
    if (!isFormChanged || !selectedLocation || !selectedInterest) {
      console.log('isFormChanged', isFormChanged)
      console.log('selectedLocation', selectedLocation)
      console.log('selectedInterest', selectedInterest)
      return
    }

    onUpdate({
      type: selectedType,
      location: selectedLocation.value,
      interests: [selectedInterest.value],
      _id,
    })
  }

  return (
    <div className={s.wrapper}>
      <div className={s.info_wrapper}>
        <div className={s.card}>
          <div className={s.profile_info}>
            <h5 className={s.profile_info_name}>{name}</h5>
            <p className={s.profile_info_channel}>{url}</p>
          </div>
          {
            iconDictionary[
              platform.toLowerCase() as keyof typeof iconDictionary
            ]
          }
        </div>
        <div className={s.card}>
          <p>{t('type', { ns: HOME_NAMESPACE })}</p>
          <SortType
            activeOption={selectedType || t('type', { ns: HOME_NAMESPACE })}
            isOpen={openSortType === 'type'}
            onChange={(value) => {
              setSelectedType(value)
              setOpenSortType(null)
            }}
            onToggle={() => handleToggle('type')}
            options={OptionsType()}
          />
        </div>
        <div className={s.card}>
          <p>{t('theme', { ns: HOME_NAMESPACE })}</p>
          <SortType
            activeOption={
              selectedInterest?.label || t('theme', { ns: HOME_NAMESPACE })
            }
            isOpen={openSortType === 'theme'}
            onChange={(value) => {
              setSelectedInterest(
                optionsInterest.find((option) => option.value === value)
              )
              setOpenSortType(null)
            }}
            onToggle={() => handleToggle('theme')}
            options={optionsInterest}
          />
        </div>
        <div className={s.card}>
          <p>{t('location', { ns: HOME_NAMESPACE })}</p>
          <SortType
            activeOption={
              selectedLocation?.label || t('location', { ns: HOME_NAMESPACE })
            }
            isOpen={openSortType === 'location'}
            onChange={(value) => {
              setSelectedLocation(
                optionsLocation.find((option) => option.value === value)
              )
              setOpenSortType(null)
            }}
            onToggle={() => handleToggle('location')}
            options={optionsLocation}
          />
        </div>
      </div>
      <div className={s.btn_wrapper}>
        <button
          className={`${s.update} ${isFormChanged && s.active}`}
          onClick={handleUpdateClick}
        >
          {t('update', { ns: HOME_NAMESPACE })}
        </button>
        <button className={s.disconnect} onClick={onDelete}>
          {t('disconnect', { ns: HOME_NAMESPACE })}
        </button>
      </div>
    </div>
  )
}
