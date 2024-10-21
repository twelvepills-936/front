import i18n from 'i18next'
// import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'

import EnHome from './src/shared/assets/locales/en/home.json'

import RuHome from './src/shared/assets/locales/ru/home.json'

import { HOME_NAMESPACE } from './src/shared/constants/namespaces'
// eslint-disable-next-line import/no-named-as-default-member
i18n
  // .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: true,
    resources: {
      en: {
        [HOME_NAMESPACE]: EnHome,
      },
      ru: {
        [HOME_NAMESPACE]: RuHome,
      },
    },

    ns: [HOME_NAMESPACE],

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
