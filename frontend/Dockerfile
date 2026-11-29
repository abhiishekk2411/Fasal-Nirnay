# ==========================================
# Fasal-Nirnay Frontend Dockerfile
# Multi-stage build with Nginx on port 3000
# ==========================================

# Stage 1: Build the Vite React application
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Accept build-time API URL, defaulting to local backend port
ARG VITE_API_URL=http://localhost:5001
ENV VITE_API_URL=${VITE_API_URL}

RUN npm run build

# Stage 2: Serve via Nginx
FROM nginx:alpine

# Copy built dist files
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy custom Nginx configuration for SPA routing on port 3000
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]
