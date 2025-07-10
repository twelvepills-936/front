import { retrieveLaunchParams } from '@telegram-apps/sdk-react'

export function getAuthHeaders() {
  const { initDataRaw } = retrieveLaunchParams()

  if (!initDataRaw) {
    return {}
  }

  return {
    Authorization: `Bearer ${btoa(initDataRaw)}`,
  }
}
