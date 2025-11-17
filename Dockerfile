# Простой Dockerfile для фронтенда
FROM node:20-alpine AS builder

WORKDIR /app

# Копируем package файлы
COPY package*.json ./

# Устанавливаем зависимости
RUN npm ci

# Копируем исходники
COPY . .

# Аргументы сборки для Vite
ARG VITE_API_URL
ARG VITE_TG_APP_LINK

# Устанавливаем переменные окружения для сборки
ENV VITE_API_URL=$VITE_API_URL
ENV VITE_TG_APP_LINK=$VITE_TG_APP_LINK

# Собираем приложение
RUN npm run build

# Production стадия с nginx
FROM nginx:alpine

# Копируем собранные файлы
COPY --from=builder /app/dist /usr/share/nginx/html

# Простая nginx конфигурация
RUN echo 'server { \
    listen 80; \
    root /usr/share/nginx/html; \
    index index.html; \
    location / { \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

