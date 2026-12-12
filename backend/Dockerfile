FROM node:22-slim
WORKDIR /app
# Copy the library list first, so Docker can reuse this step next time
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY server.js .
# Do not run as the admin (root) user
USER node
CMD ["node", "server.js"]
