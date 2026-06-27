# --- Сборка фронтенда ---
FROM node:20-alpine AS build
WORKDIR /app

COPY package.json ./
RUN npm install

COPY . .
# В Docker фронтенд работает с бэкендом через nginx-прокси (/api), base = "/".
ENV VITE_API_URL=/api
ENV VITE_BASE=/
RUN npm run build

# --- Раздача статики через nginx ---
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
