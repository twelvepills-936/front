import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useLaunchParams } from '@telegram-apps/sdk-react'
import { AppRoot } from '@telegram-apps/telegram-ui'
import '@scss/variables.scss'
import { AxiosError } from 'axios'
import { I18nextProvider } from 'react-i18next'
import { RoutesConfig } from '@/pages/RoutesConfig'
import i18n from '../i18n'
import { ModalQueueProvider } from './providers/ModalsQueueProvider/ModalsQueueProvider'
import { UserProvider } from './providers/UserProvider/UserProvider'
import { COMMON_NAMESPACE } from './shared/constants/namespaces'

const queryClinet = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        if ((error as AxiosError).response?.status === 400) {
          return false
        }

        return failureCount < 3
      },
    },
  },
})

export function App() {
  const lp = useLaunchParams()

  // const { theme, setTheme } = useTheme()

  return (
    <AppRoot platform={['macos', 'ios'].includes(lp.platform) ? 'ios' : 'base'}>
      <QueryClientProvider client={queryClinet}>
        <UserProvider>
          <ModalQueueProvider>
            <I18nextProvider
              defaultNS={COMMON_NAMESPACE}
              i18n={i18n}
            >
            <RoutesConfig />
            </I18nextProvider>
          </ModalQueueProvider>
        </UserProvider>
      </QueryClientProvider>
    </AppRoot>
  )
}
