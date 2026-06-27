FROM node:20-alpine

WORKDIR /app

# Сначала зависимости — для кэширования слоёв.
COPY package.json ./
RUN npm install --omit=dev

COPY src ./src

EXPOSE 4000
CMD ["node", "src/server.js"]
