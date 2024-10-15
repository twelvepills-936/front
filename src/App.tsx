import { useLaunchParams } from '@telegram-apps/sdk-react'
import { AppRoot } from '@telegram-apps/telegram-ui'
import '@scss/variables.scss'
import { RoutesConfig } from '@/pages/RoutesConfig'
import { useTheme } from './providers/ThemeProvider'

export function App() {
  const lp = useLaunchParams()

  const { theme, setTheme } = useTheme()

  return (
    <AppRoot platform={['macos', 'ios'].includes(lp.platform) ? 'ios' : 'base'}>
      <RoutesConfig />
      <button
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        style={{ position: 'absolute', top: 0 }}
      >
        switch
      </button>
    </AppRoot>
  )
}
