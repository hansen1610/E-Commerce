# Layer 1: Build & Base
FROM node:18-slim AS base

# Create app directory
WORKDIR /usr/src/app

# Install dependencies (L2 caching)
COPY package*.json ./
RUN npm install --production

# Layer 3: Application Code
COPY . .

# Environment
ENV NODE_ENV=production
ENV PORT=5000

# Expose only the required port
EXPOSE 5000

# Start command
CMD [ "node", "server.js" ]
