FROM node:20-slim AS builder
WORKDIR /app

# Install minimal build dependencies for native modules
RUN apt-get update \
	&& apt-get install -y --no-install-recommends python3 build-essential ca-certificates curl git \
	&& rm -rf /var/lib/apt/lists/*

# Install deps for the monorepo and build only the API workspace
COPY package.json package-lock.json ./
COPY packages ./packages
COPY apps/api ./apps/api

RUN npm ci
RUN npm run build -w @tools/api
RUN npm prune --production

FROM node:20-slim AS runner
WORKDIR /app
ENV NODE_ENV=production

# Install runtime packages required for document processing (soffice, gs, pdf tools and fonts)
RUN apt-get update \
	&& apt-get install -y --no-install-recommends libreoffice libreoffice-core libreoffice-writer ghostscript poppler-utils fonts-dejavu-core ca-certificates \
	&& rm -rf /var/lib/apt/lists/*

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages ./packages
COPY --from=builder /app/apps/api/dist ./dist

# Make workspace packages resolvable at runtime under node_modules
# Remove any conflicting @tools entry then create symlinks for each package
RUN rm -rf /app/node_modules/@tools \
	&& mkdir -p /app/node_modules/@tools \
	&& for pkg in /app/packages/*; do \
		name=$(basename "$pkg"); \
		ln -s "$pkg" "/app/node_modules/@tools/$name" || cp -R "$pkg" "/app/node_modules/@tools/$name"; \
	done

EXPOSE 8080
CMD ["node", "dist/index.js"]
