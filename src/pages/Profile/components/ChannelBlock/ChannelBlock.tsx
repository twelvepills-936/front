import { FC, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useOptionsInterest, useOptionsLocation } from '@/pages/Home/mock'
import { IChannel } from '@/shared/api/types'
import { HOME_NAMESPACE } from '@/shared/constants/namespaces'
import { SortType } from '@/shared/ui/SortType/SortType'
import { User } from '@/shared/ui/User/User'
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

type ChannelBlockProps = IChannel & {
  onDelete: () => void
}

export const ChannelBlock: FC<ChannelBlockProps> = (props) => {
  const { name, url, type, location, onDelete, interests } = props

  const [selectedType, setSelectedType] = useState<string>(type)
  const [selectedLocation, setSelectedLocation] = useState<string>(location)
  const [selectedInterest, setSelectedInterest] = useState<string>(
    interests[0] || ''
  )

  const { t } = useTranslation([HOME_NAMESPACE])

  const [openSortType, setOpenSortType] = useState<string | null>(null)

  const optionsInterest = useOptionsInterest()

  const optionsLocation = useOptionsLocation()

  const handleToggle = (sortType: string) => {
    setOpenSortType(openSortType === sortType ? null : sortType)
  }

  return (
    <div className={s.wrapper}>
      <div className={s.info_wrapper}>
        <User link={url} name={name} />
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
              selectedInterest || t('theme', { ns: HOME_NAMESPACE })
            }
            isOpen={openSortType === 'theme'}
            onChange={(value) => {
              setSelectedInterest(value)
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
              selectedLocation || t('location', { ns: HOME_NAMESPACE })
            }
            isOpen={openSortType === 'location'}
            onChange={(value) => {
              setSelectedLocation(value)
              setOpenSortType(null)
            }}
            onToggle={() => handleToggle('location')}
            options={optionsLocation}
          />
        </div>
      </div>
      <div className={s.btn_wrapper}>
        <p className={s.update}>{t('update', { ns: HOME_NAMESPACE })}</p>
        <p className={s.disconnect} onClick={onDelete}>
          {t('disconnect', { ns: HOME_NAMESPACE })}
        </p>
      </div>
    </div>
  )
}
