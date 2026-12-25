# Stage 1: Builder
FROM node:24-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies
RUN npm ci

# Copy project files
COPY tsconfig*.json ./
COPY src ./src

# Compile TypeScript
RUN npm run build


# Stage 2: Runner
FROM node:24-alpine AS runner

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev && npm cache clean --force

# Copy compiled JavaScript from builder
COPY --from=builder /app/dist ./dist

# Application port
EXPOSE 3000

# Start application
CMD ["node", "dist/server.js"]