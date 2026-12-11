FROM node:22-bookworm-slim

WORKDIR /app

# Install OpenSSL and trusted CA certificates
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
      openssl \
      ca-certificates && \
    rm -rf /var/lib/apt/lists/*

ENV NODE_ENV=production
ENV PORT=5001

COPY package*.json ./
COPY prisma.config.ts ./
COPY prisma ./prisma
COPY src ./src

RUN npm ci

# Temporary placeholder used only for Prisma generation
RUN DATABASE_URL="postgresql://placeholder:placeholder@localhost:5432/placeholder?schema=public" \
    npx prisma generate

EXPOSE 5001

CMD ["npm", "start"]