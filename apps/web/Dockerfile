FROM node:20-alpine AS builder
WORKDIR /app

# Bring workspace files and install
COPY package.json package-lock.json ./
COPY packages ./packages
COPY apps/web ./apps/web

RUN npm ci
RUN npm run build -w @tools/web
RUN npm prune --production

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages ./packages
COPY --from=builder /app/apps/web/.next ./apps/web/.next
RUN mkdir -p /app/apps/web/public
COPY --from=builder /app/apps/web/package.json ./apps/web/package.json

# Make workspace packages resolvable at runtime under node_modules
RUN mkdir -p /app/node_modules/@tools && cp -R /app/packages/* /app/node_modules/@tools/

EXPOSE 3000
WORKDIR /app/apps/web
CMD ["npm", "run", "start"]
