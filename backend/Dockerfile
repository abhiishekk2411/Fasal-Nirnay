# ==========================================
# Fasal-Nirnay Backend Dockerfile
# Node 20 Alpine - Production Ready
# ==========================================
FROM node:20-alpine

WORKDIR /app

# Install dependencies first (leverages Docker cache)
COPY package*.json ./
RUN npm install --omit=dev

# Copy application source code
COPY . .

# Expose backend API port
EXPOSE 5001

# Start the Express server
CMD ["npm", "start"]
