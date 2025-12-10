import { StrictMode } from 'react'
import { retrieveLaunchParams } from '@telegram-apps/sdk-react'
import '@telegram-apps/telegram-ui/dist/styles.css'
import './shared/assets/style/index.scss'
// Mock the environment in case, we are outside Telegram.
import './mockEnv.ts'
import ReactDOM from 'react-dom/client'
import { ErrorBoundary, ErrorBlock } from '@/features/ErrorBoundary'
import { init } from '@/init.ts'
import { App } from './App.tsx'
import i18n from '../i18n'

// Ensure Russian language is set by default if not already set
if (!localStorage.getItem('language')) {
  localStorage.setItem('language', 'ru')
  i18n.changeLanguage('ru')
}

// Configure all application dependencies.
init(retrieveLaunchParams().startParam === 'debug' || import.meta.env.DEV)

// Suppress HMR WebSocket errors in console (common in Telegram WebView)
if (import.meta.env.DEV && import.meta.hot) {
  // Suppress "failed to fetch" errors from HMR WebSocket
  const originalError = console.error
  console.error = (...args: any[]) => {
    const message = args[0]?.toString() || ''
    // Filter out HMR WebSocket connection errors
    if (
      message.includes('WebSocket') ||
      message.includes('failed to fetch') ||
      message.includes('HMR') ||
      message.includes('ws://') ||
      message.includes('wss://')
    ) {
      // Silently ignore HMR connection errors
      return
    }
    originalError.apply(console, args)
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary fallback={ErrorBlock}>
      {/* <ThemeProvider> */}
      <App />
      {/* </ThemeProvider> */}
    </ErrorBoundary>
  </StrictMode>
)
