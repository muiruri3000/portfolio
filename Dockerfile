# Stage 1: Build static Next.js export
FROM node:20-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ARG NEXT_PUBLIC_SITE_URL=https://muiruri.top
ARG NEXT_PUBLIC_CONTACT_ENDPOINT=""
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
ENV NEXT_PUBLIC_CONTACT_ENDPOINT=${NEXT_PUBLIC_CONTACT_ENDPOINT}
ENV NEXT_TELEMETRY_DISABLED=1
ENV NEXT_OUTPUT=export

RUN npm run build

# Stage 2: Serve static files with lightweight nginx
FROM nginx:1.27-alpine AS runner

RUN rm -rf /usr/share/nginx/html/*
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/out /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz || exit 1
