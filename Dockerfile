# 1. Use official Node image
FROM node:18-alpine

# 2. Set working directory
WORKDIR /app

# 3. Install dependencies
COPY package*.json ./
RUN npm install

# 4. Copy source code
COPY . .

# 5. Build app
RUN npm run build

# 6. Expose port & start
EXPOSE 3000
CMD ["npm", "start"]
