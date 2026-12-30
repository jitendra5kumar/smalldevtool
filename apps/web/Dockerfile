FROM node:20-alpine AS builder
WORKDIR /app

# NEXT_PUBLIC_ values are fixed at build time
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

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
COPY --from=builder /app/apps/web/public ./apps/web/public
COPY --from=builder /app/apps/web/next.config.mjs ./apps/web/next.config.mjs
COPY --from=builder /app/apps/web/package.json ./apps/web/package.json

# Make workspace packages resolvable at runtime under node_modules
# Remove any conflicting @tools entry then create symlinks for each package
RUN rm -rf /app/node_modules/@tools \
	&& mkdir -p /app/node_modules/@tools \
	&& for pkg in /app/packages/*; do \
		name=$(basename "$pkg"); \
		ln -s "$pkg" "/app/node_modules/@tools/$name" || cp -R "$pkg" "/app/node_modules/@tools/$name"; \
	done

EXPOSE 3000
WORKDIR /app/apps/web
CMD ["npm", "run", "start"]
