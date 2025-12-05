import {
  backButton,
  viewport,
  themeParams,
  miniApp,
  initData,
  $debug,
  init as initSDK,
  retrieveLaunchParams,
  settingsButton,
} from '@telegram-apps/sdk-react'
import { initMetrika } from '@/shared/utils/metrika'

const mobilePlatforms = ['android', 'ios']

/**
 * Initializes the application and configures its dependencies.
 */
export function init(debug: boolean): void {
  // Set @telegram-apps/sdk-react debug mode.
  $debug.set(debug)

  // Initialize special event handlers for Telegram Desktop, Android, iOS, etc.
  // Also, configure the package.
  initSDK()

  const launchParams = retrieveLaunchParams()

  // Mount all components used in the project.
  backButton.isSupported() && backButton.mount()
  settingsButton.isSupported() && settingsButton.mount()
  miniApp.mount()
  themeParams.mount()
  initData.restore()
  void viewport
    .mount()
    .catch((e) => {
      console.error('Something went wrong mounting the viewport', e)
    })
    .then(() => {
      if (
        viewport.requestFullscreen.isAvailable() &&
        mobilePlatforms.includes(launchParams.platform)
      ) {
        viewport.requestFullscreen()
        viewport.isFullscreen() // true
      }
      viewport.bindCssVars()
    })

  // Define components-related CSS variables.
  // viewport.bindCssVars()
  miniApp.bindCssVars()
  themeParams.bindCssVars()

  // Initialize Yandex.Metrika
  initMetrika()

  // Add Eruda if needed.
  debug &&
    import('eruda').then((lib) => lib.default.init()).catch(console.error)
}
