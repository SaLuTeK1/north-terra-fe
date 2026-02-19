FROM node:20-alpine

WORKDIR /app

# щоб краще кешувалось
COPY package*.json ./

# Встановлюємо ВСІ залежності (включаючи dev), бо вони потрібні для build
RUN npm ci || npm install

# копіюємо код
COPY . .

# 🔹 Приймаємо build-args з docker build
ARG NEXT_PUBLIC_GA_ID

# 🔹 Прописуємо їх в ENV, щоб Next бачив їх під час build
ENV NEXT_PUBLIC_GA_ID=${NEXT_PUBLIC_GA_ID}

# білд
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
