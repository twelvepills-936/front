import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Select } from './Select/Select'
// import { Select } from './Select/Select'

const languages = [
  { name: 'ru', label: 'Русский' },
  { name: 'en', label: 'English' },
]

const accepted = ['ru', 'en']

const LANGUAGE_NAME = 'language'

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation()
  const [isSwitching, setSwitching] = useState(false)
  const [lang, setLang] = useState('en')

  const changeLanguage = async (lng: string) => {
    try {
      setSwitching(true)
      localStorage.setItem(LANGUAGE_NAME, lng)
      setLang(lng)
      await i18n.changeLanguage(lng)
    } catch (e) {
      console.log(e)
    } finally {
      setSwitching(false)
    }
  }

  useEffect(() => {
    let lng = i18n.language ?? ''
    lng = lng.split('-')[0]
    lng = lng.split('_')[0]

    if (!accepted.includes(lng)) lng = 'en'

    setLang(lng)
  }, [i18n.language])

  return (
    <Select
      disabled={isSwitching}
      onChange={(lng) => changeLanguage(lng.name)}
      value={lang}
      variants={languages}
    />
  )
}
