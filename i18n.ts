import i18n from 'i18next'
// import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'

import EnChannels from './src/shared/assets/locales/en/channels.json'
import EnCommon from './src/shared/assets/locales/en/common.json'
import EnHome from './src/shared/assets/locales/en/home.json'
import EnSettings from './src/shared/assets/locales/en/settings.json'
import EnTask from './src/shared/assets/locales/en/task.json'
import EnWallet from './src/shared/assets/locales/en/wallet.json'

import RuChannels from './src/shared/assets/locales/ru/channels.json'
import RuCommon from './src/shared/assets/locales/ru/common.json'
import RuHome from './src/shared/assets/locales/ru/home.json'
import RuSettings from './src/shared/assets/locales/ru/settings.json'
import RuTask from './src/shared/assets/locales/ru/task.json'
import RuWallet from './src/shared/assets/locales/ru/wallet.json'

import {
  HOME_NAMESPACE,
  COMMON_NAMESPACE,
  SETTINGS_NAMESPACE,
  TASK_NAMESPACE,
  WALLET_NAMESPACE,
  CHANNELS_NAMESPACE,
} from './src/shared/constants/namespaces'
// eslint-disable-next-line import/no-named-as-default-member
// Get saved language from localStorage or default to Russian
const getInitialLanguage = () => {
  if (typeof window !== 'undefined') {
    const savedLang = localStorage.getItem('language')
    if (savedLang === 'ru' || savedLang === 'en') {
      return savedLang
    }
  }
  return 'ru' // Default to Russian
}

i18n
  // .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    lng: getInitialLanguage(),
    fallbackLng: 'ru',
    debug: false, // Disable debug to reduce console spam
    resources: {
      en: {
        [HOME_NAMESPACE]: EnHome,
        [COMMON_NAMESPACE]: EnCommon,
        [SETTINGS_NAMESPACE]: EnSettings,
        [TASK_NAMESPACE]: EnTask,
        [WALLET_NAMESPACE]: EnWallet,
        [CHANNELS_NAMESPACE]: EnChannels,
      },
      ru: {
        [HOME_NAMESPACE]: RuHome,
        [COMMON_NAMESPACE]: RuCommon,
        [SETTINGS_NAMESPACE]: RuSettings,
        [TASK_NAMESPACE]: RuTask,
        [WALLET_NAMESPACE]: RuWallet,
        [CHANNELS_NAMESPACE]: RuChannels,
      },
    },

    ns: [HOME_NAMESPACE, COMMON_NAMESPACE, SETTINGS_NAMESPACE, TASK_NAMESPACE, WALLET_NAMESPACE, CHANNELS_NAMESPACE],

    interpolation: {},
    react: {
      bindI18n: 'languageChanged',
      bindI18nStore: '',
      transEmptyNodeValue: '',
      transSupportBasicHtmlNodes: true,
      transKeepBasicHtmlNodesFor: ['br', 'strong', 'i'],
      useSuspense: true,
    },
  })

export default i18n
