# syntax=docker/dockerfile:1

FROM node:22-alpine AS base
WORKDIR /app

FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci --only=production

ARG MEDIA_TARBALL_URL

FROM base AS builder
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN mkdir -p public/images && \
    if [ -n "$MEDIA_TARBALL_URL" ]; then \
      wget -q "$MEDIA_TARBALL_URL" -O /tmp/media.tar.gz && \
      tar -xzf /tmp/media.tar.gz -C public/ && \
      rm /tmp/media.tar.gz; \
    fi
RUN npm run build

FROM base AS runner
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"
CMD ["node", "server.js"]
