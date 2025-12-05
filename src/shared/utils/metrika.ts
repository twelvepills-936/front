/**
 * Яндекс.Метрика utility
 * Модуль для отслеживания целей и событий в Яндекс.Метрике
 */

// Типы для ym функции
declare global {
  interface Window {
    ym?: (counterId: number, method: string, goal: string, params?: any) => void
  }
}

// ID счетчика Яндекс.Метрики (из index.html)
const METRIKA_COUNTER_ID = 105475130

/**
 * Цели для отслеживания
 */
export const MetrikaGoals = {
  // Переход в задание
  TASK_OPEN: 'task_open',
  
  // Верификация
  VERIFICATION_CLICK: 'verification_click',
  
  // Кошелек
  WALLET_OPEN: 'wallet_open',
  
  // Реферальная программа
  REFERRAL_OPEN: 'referral_open',
  REFERRAL_COPY: 'referral_copy',
  
  // Добавить канал
  CHANNEL_ADD_CLICK: 'channel_add_click',
  CHANNEL_ADDED: 'channel_added',
  
  // Задание на модерации
  TASK_SUBMIT_MODERATION: 'task_submit_moderation',
  
  // Задание выполнено
  TASK_COMPLETED: 'task_completed',
  
  // Вывод средств
  WITHDRAW_OPEN: 'withdraw_open',
  WITHDRAW_SUCCESS: 'withdraw_success',
} as const

export type MetrikaGoal = typeof MetrikaGoals[keyof typeof MetrikaGoals]

/**
 * Отправка цели в Яндекс.Метрику
 * @param goal - название цели
 * @param params - дополнительные параметры
 */
export const sendMetrikaGoal = (goal: MetrikaGoal, params?: Record<string, any>): void => {
  if (typeof window === 'undefined' || !window.ym) {
    console.warn('Яндекс.Метрика: счетчик не инициализирован')
    return
  }

  try {
    window.ym(METRIKA_COUNTER_ID, 'reachGoal', goal, params)
    console.log(`Яндекс.Метрика: цель "${goal}" отправлена`, params)
  } catch (error) {
    console.error('Яндекс.Метрика: ошибка отправки цели', error)
  }
}

/**
 * Инициализация Яндекс.Метрики
 * Проверяет наличие счетчика на странице
 */
export const initMetrika = (): boolean => {
  if (typeof window === 'undefined') {
    return false
  }

  // Ждем инициализации счетчика
  const checkMetrika = () => {
    if (window.ym) {
      console.log(`Яндекс.Метрика: счетчик ${METRIKA_COUNTER_ID} инициализирован`)
      return true
    }
    return false
  }

  // Проверяем сразу
  if (checkMetrika()) {
    return true
  }

  // Если еще не готов, ждем
  let attempts = 0
  const maxAttempts = 10
  const interval = setInterval(() => {
    attempts++
    if (checkMetrika() || attempts >= maxAttempts) {
      clearInterval(interval)
    }
  }, 500)

  return false
}

