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
ENV PATH="/opt/venv/bin:$PATH"
ENV U2NET_HOME="/app/.u2net"

# Install runtime packages required for document & AI image processing
RUN apt-get update \
	&& apt-get install -y --no-install-recommends \
		libreoffice libreoffice-core libreoffice-writer \
		ghostscript poppler-utils fonts-dejavu-core ca-certificates \
		python3 python3-venv libglib2.0-0 libgomp1 \
	&& rm -rf /var/lib/apt/lists/*

# Install rembg (CPU ONNX runtime) and pre-cache the u2net model at build time
RUN python3 -m venv /opt/venv \
	&& /opt/venv/bin/pip install --no-cache-dir --upgrade pip \
	&& /opt/venv/bin/pip install --no-cache-dir "rembg[cpu]" pillow \
	&& mkdir -p /app/.u2net \
	&& /opt/venv/bin/python -c "from rembg import new_session; new_session('u2net')"

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages ./packages
COPY --from=builder /app/apps/api/dist ./dist
COPY apps/api/bgremove.py ./bgremove.py

# Make workspace packages resolvable at runtime under node_modules
RUN rm -rf /app/node_modules/@tools \
	&& mkdir -p /app/node_modules/@tools \
	&& for pkg in /app/packages/*; do \
		name=$(basename "$pkg"); \
		ln -s "$pkg" "/app/node_modules/@tools/$name" || cp -R "$pkg" "/app/node_modules/@tools/$name"; \
	done

EXPOSE 8080
CMD ["node", "dist/index.js"]
