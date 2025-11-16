import { retrieveLaunchParams } from '@telegram-apps/sdk-react'

export function getAuthHeaders() {
  const { initDataRaw } = retrieveLaunchParams()

  // В режиме разработки или если нет Telegram данных - используем тестовый токен
  if (!initDataRaw) {
    return {
      Authorization: 'Bearer test-admin-token-12345',
    }
  }

  return {
    Authorization: `Bearer ${btoa(initDataRaw)}`,
  }
}
