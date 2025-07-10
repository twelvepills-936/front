import { retrieveLaunchParams } from '@telegram-apps/sdk-react'

export function getAuthHeaders() {
  const { initDataRaw } = retrieveLaunchParams()

  if (!initDataRaw) {
    return {}
  }

  const token =
    'cXVlcnlfaWQ9QUFHeFY3OGhBQUFBQUxGWHZ5RkYzb25DJnVzZXI9JTdCJTIyaWQlMjIlM0E1NjYxODc5NTMlMkMlMjJmaXJzdF9uYW1lJTIyJTNBJTIyTWFrc2ltJTIyJTJDJTIybGFzdF9uYW1lJTIyJTNBJTIyJTIyJTJDJTIydXNlcm5hbWUlMjIlM0ElMjJmaWV6enl5JTIyJTJDJTIybGFuZ3VhZ2VfY29kZSUyMiUzQSUyMnJ1JTIyJTJDJTIyaXNfcHJlbWl1bSUyMiUzQXRydWUlMkMlMjJhbGxvd3Nfd3JpdGVfdG9fcG0lMjIlM0F0cnVlJTJDJTIycGhvdG9fdXJsJTIyJTNBJTIyaHR0cHMlM0ElNUMlMkYlNUMlMkZ0Lm1lJTVDJTJGaSU1QyUyRnVzZXJwaWMlNUMlMkYzMjAlNUMlMkY2U291SFMyVTZqUzBScEl0UzRQNllLOTYxUFFZSUNmbkJEYUdROFdaQjcwLnN2ZyUyMiU3RCZhdXRoX2RhdGU9MTc1MjA3MjI4NCZzaWduYXR1cmU9Z1pheC0zSkoya0gybU1nSjRXYmpPaVRPWUpwU3ZkRmNwZEhoOEIyTFpMZmN5bUMzeUdiTWZLak5GSU12aVlDQXFJaWZjaVNlVndfWW1tY0k0VzNORGcmaGFzaD03MTYxMzgyOGFmMjZkZTRkY2VhZTk5NWFjYjZkZWFmM2VmOGQxNTMwMDE5YmFlYzRlMDJiNTEwY2U2ZDNiNzhm'
  return {
    // Authorization: `Bearer ${btoa(initDataRaw)}`,
    Authorization: `Bearer ${token}`,
  }
}
