# Imagen oficial de Node, la misma versión principal que usamos en desarrollo
FROM node:26-slim

ENV NODE_ENV=production

WORKDIR /app

# Primero solo las dependencias: si no cambian, Docker reutiliza esta capa
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY src ./src

# La API no necesita permisos de administrador dentro del contenedor
USER node

EXPOSE 3000

CMD ["node", "src/servidor.js"]
