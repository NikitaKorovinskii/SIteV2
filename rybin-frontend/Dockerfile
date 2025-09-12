# Базовый образ с Node.js
FROM node:20-alpine AS build

# Рабочая директория
WORKDIR /app

# Копируем package.json и package-lock.json
COPY package*.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем весь проект
COPY . .

# Собираем Angular приложение в production
RUN npm run build -- --output-path=dist --configuration=production

# Используем nginx для отдачи статических файлов
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html

# Копируем конфиг nginx (если есть особый)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
