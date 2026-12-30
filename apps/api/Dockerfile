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

# Install runtime packages required for document & AI image processing
RUN apt-get update \
	&& apt-get install -y --no-install-recommends \
		libreoffice libreoffice-core libreoffice-writer \
		ghostscript poppler-utils fonts-dejavu-core ca-certificates \
		python3 python3-venv libglib2.0-0 libgomp1 \
	&& rm -rf /var/lib/apt/lists/*

# Background removal: ONNX runtime and the IS-Net model (Apache 2.0), checked and stored in the image
ENV BGREMOVE_MODEL=/app/models/isnet-general-use.onnx
RUN python3 -m venv /opt/venv \
	&& /opt/venv/bin/pip install --no-cache-dir "onnxruntime>=1.18,<2" "numpy>=1.26,<3" "pillow>=10,<13" \
	&& mkdir -p /app/models \
	&& /opt/venv/bin/python -c "import urllib.request as u; u.urlretrieve('https://github.com/danielgatis/rembg/releases/download/v0.0.0/isnet-general-use.onnx', '$BGREMOVE_MODEL')" \
	&& echo "60920e99c45464f2ba57bee2ad08c919a52bbf852739e96947fbb4358c0d964a  $BGREMOVE_MODEL" | sha256sum -c -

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
