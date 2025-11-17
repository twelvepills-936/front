# 🚀 Деплой фронтенда на Timeweb Cloud

## Проблема

Фронтенд постоянно перезапускается из-за того, что переменные окружения `VITE_API_URL` не передаются на этапе сборки.

## ✅ Решение

### Шаг 1: Настройка переменных окружения в Timeweb

1. Зайдите в **Timeweb Cloud Panel**
2. Откройте ваше приложение **Static Site** (фронтенд)
3. Перейдите в раздел **"Переменные окружения"** или **"Build settings"**
4. Добавьте следующие переменные:

```bash
VITE_API_URL=https://facebasemain-old-back-150d.twc1.net
VITE_TG_APP_LINK=https://t.me/test_fb_mini_app_bot/app
```

**⚠️ ВАЖНО:** URL должен быть **БЕЗ `/api` в конце**, потому что в коде уже добавляется `/api`.

### Шаг 2: Пересоберите приложение

После добавления переменных:

**Вариант A (через UI):**
- Нажмите кнопку **"Пересобрать приложение"** или **"Rebuild"**

**Вариант B (через Git):**
```bash
git add .
git commit -m "fix: update Dockerfile with build args"
git push origin main
```

Timeweb автоматически запустит пересборку.

---

## 🧪 Проверка

После успешного деплоя:

1. **Откройте фронтенд** в браузере:
   ```
   https://facebasemain-frontend-8f7c.twc1.net
   ```

2. **Откройте DevTools** (F12) → **Network** → проверьте запросы
   
   Должны идти на:
   ```
   https://facebasemain-old-back-150d.twc1.net/api/brands
   https://facebasemain-old-back-150d.twc1.net/api/tasks
   https://facebasemain-old-back-150d.twc1.net/api/profiles
   ```

3. **Проверьте логи** в Timeweb Panel
   
   Не должно быть постоянных перезапусков!

---

## 🔧 Локальное тестирование

Чтобы протестировать локально с production настройками:

```bash
# Соберите образ с переменными
docker build \
  --build-arg VITE_API_URL=https://facebasemain-old-back-150d.twc1.net \
  --build-arg VITE_TG_APP_LINK=https://t.me/test_fb_mini_app_bot/app \
  -t facebase-frontend \
  .

# Запустите контейнер
docker run -p 3000:80 facebase-frontend

# Откройте http://localhost:3000
```

---

## 📊 Troubleshooting

### Проблема: Фронтенд всё ещё перезапускается

**Проверьте логи:**
```bash
# В Timeweb Panel → Logs
```

**Возможные причины:**
1. Переменные не установлены → добавьте в Build settings
2. OOM (нехватка памяти) → увеличьте тариф
3. Build падает → проверьте логи сборки

### Проблема: API запросы идут на localhost

**Решение:**
- Убедитесь, что в Timeweb установлена переменная `VITE_API_URL`
- Пересоберите приложение (важно!)
- Очистите кеш браузера (Ctrl+Shift+R)

### Проблема: Ошибка 404 на API запросах

**Проверьте:**
1. Бэкенд работает:
   ```bash
   curl https://facebasemain-old-back-150d.twc1.net/health
   ```
   
2. URL правильный (без двойного `/api`):
   - ✅ `https://facebasemain-old-back-150d.twc1.net/api/brands`
   - ❌ `https://facebasemain-old-back-150d.twc1.net/api/api/brands`

---

## 🎯 Важные моменты

1. **Vite зашивает переменные в бандл на этапе сборки**
   - После изменения `VITE_*` переменных нужна пересборка!

2. **URL без `/api` в конце**
   - В коде (`config.ts`) уже добавляется `/api`

3. **Build Args vs Runtime Env**
   - `VITE_*` переменные нужны на **BUILD TIME**, а не runtime
   - В Dockerfile они передаются через `ARG` и `ENV`

---

## ✅ Готово!

После выполнения этих шагов:
- ✅ Фронтенд перестанет перезапускаться
- ✅ API запросы будут идти на правильный URL
- ✅ Данные из БД начнут отображаться

Вопросы? Проверьте логи в Timeweb Panel! 🚀

