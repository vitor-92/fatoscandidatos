# Build usado pelo Railway (railway.json -> builder DOCKERFILE).
FROM node:22-alpine AS build
WORKDIR /app
# Railway repassa variaveis do servico declaradas como ARG (opcional: dominio publico para canonical/OG).
ARG SITE_URL
ENV SITE_URL=${SITE_URL}
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts && npm cache clean --force
COPY --from=build /app/dist ./dist
COPY server.mjs ./
USER node
EXPOSE 3000
CMD ["node", "server.mjs"]
