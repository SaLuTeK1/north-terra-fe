# 1. Use official Node image
FROM node:18-alpine

# 2. Set working directory
WORKDIR /app

# 3. Define build arguments
ARG NODE_ENV
ARG NEXT_PUBLIC_GOOGLE_MAPS_API_KEY

# 4. Set environment variables from args
ENV NODE_ENV=$NODE_ENV
ENV NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=$NEXT_PUBLIC_GOOGLE_MAPS_API_KEY

# 5. Install dependencies
COPY package*.json ./
RUN npm install

# 6. Copy source code
COPY . .

# 7. Build app (з ENV всередині контейнера)
RUN npm run build

# 8. Expose port & start
EXPOSE 3000
CMD ["npm", "start"]
