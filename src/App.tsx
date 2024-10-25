import { useLaunchParams } from '@telegram-apps/sdk-react'
import { AppRoot } from '@telegram-apps/telegram-ui'
import '@scss/variables.scss'
import { I18nextProvider } from 'react-i18next'
import { RoutesConfig } from '@/pages/RoutesConfig'
import i18n from '../i18n'
import { ModalQueueProvider } from './providers/ModalsQueueProvider/ModalsQueueProvider'
import { COMMON_NAMESPACE } from './shared/constants/namespaces'

export function App() {
  const lp = useLaunchParams()

  // const { theme, setTheme } = useTheme()

  return (
    <AppRoot platform={['macos', 'ios'].includes(lp.platform) ? 'ios' : 'base'}>
      <ModalQueueProvider>
        <I18nextProvider
          defaultNS={COMMON_NAMESPACE}
          i18n={i18n}
        ></I18nextProvider>
        <RoutesConfig />
        <button
          // onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          style={{ position: 'absolute', top: 0, right: 0 }}
        >
          switch
        </button>
      </ModalQueueProvider>
    </AppRoot>
  )
}
