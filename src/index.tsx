import { StrictMode } from 'react'
import { retrieveLaunchParams } from '@telegram-apps/sdk-react'
import '@telegram-apps/telegram-ui/dist/styles.css'
import './shared/assets/style/index.scss'
// Mock the environment in case, we are outside Telegram.
import './mockEnv.ts'
import ReactDOM from 'react-dom/client'
import { ErrorBoundary, ErrorBlock } from '@/features/ErrorBoundary'
import { init } from '@/init.ts'
import { ThemeProvider } from '@/providers/ThemeProvider'
import { App } from './App.tsx'

// Configure all application dependencies.
init(retrieveLaunchParams().startParam === 'debug' || import.meta.env.DEV)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary fallback={ErrorBlock}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </ErrorBoundary>
  </StrictMode>
)
