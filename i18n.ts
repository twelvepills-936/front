import i18n from 'i18next'
// import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'

import EnCommon from './src/shared/assets/locales/en/common.json'
import EnHome from './src/shared/assets/locales/en/home.json'
import EnSettings from './src/shared/assets/locales/en/settings.json'
import EnTask from './src/shared/assets/locales/en/task.json'
import EnWallet from './src/shared/assets/locales/en/wallet.json'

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
} from './src/shared/constants/namespaces'
// eslint-disable-next-line import/no-named-as-default-member
i18n
  // .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'ru',
    debug: true,
    resources: {
      en: {
        [HOME_NAMESPACE]: EnHome,
        [COMMON_NAMESPACE]: EnCommon,
        [SETTINGS_NAMESPACE]: EnSettings,
        [TASK_NAMESPACE]: EnTask,
        [WALLET_NAMESPACE]: EnWallet,
      },
      ru: {
        [HOME_NAMESPACE]: RuHome,
        [COMMON_NAMESPACE]: RuCommon,
        [SETTINGS_NAMESPACE]: RuSettings,
        [TASK_NAMESPACE]: RuTask,
        [WALLET_NAMESPACE]: RuWallet,
      },
    },

    ns: [HOME_NAMESPACE, COMMON_NAMESPACE, SETTINGS_NAMESPACE, TASK_NAMESPACE, WALLET_NAMESPACE],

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
