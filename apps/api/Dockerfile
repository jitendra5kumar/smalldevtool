FROM node:20-alpine AS builder
WORKDIR /app

# Install deps for the monorepo and build only the API workspace
COPY package.json package-lock.json ./
COPY packages ./packages
COPY apps/api ./apps/api

RUN npm ci
RUN npm run build -w @tools/api
RUN npm prune --production

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages ./packages
COPY --from=builder /app/apps/api/dist ./dist

# Make workspace packages resolvable at runtime under node_modules
RUN mkdir -p /app/node_modules/@tools && cp -R /app/packages/* /app/node_modules/@tools/

EXPOSE 8080
CMD ["node", "dist/index.js"]
