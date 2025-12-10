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
  const [lang, setLang] = useState('ru')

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
    // Check localStorage first
    const savedLang = localStorage.getItem(LANGUAGE_NAME)
    if (savedLang && accepted.includes(savedLang)) {
      if (i18n.language !== savedLang) {
        i18n.changeLanguage(savedLang)
      }
      setLang(savedLang)
      return
    }

    // Then check current i18n language
    let lng = i18n.language ?? ''
    lng = lng.split('-')[0]
    lng = lng.split('_')[0]

    // Default to Russian instead of English
    if (!accepted.includes(lng)) {
      lng = 'ru'
      if (i18n.language !== 'ru') {
        i18n.changeLanguage('ru')
      }
    }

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
