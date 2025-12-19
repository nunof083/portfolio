# Étape 1 : Construction
FROM node:20-alpine AS builder

WORKDIR /app

# On copie d'abord les fichiers de dépendances pour profiter du cache Docker
COPY package*.json ./
COPY tsconfig.json ./

# Installation des dépendances
RUN npm install

# Copie du code source
COPY src ./src

# Compilation du TypeScript vers JavaScript (dossier build/)
RUN npx tsc

# Étape 2 : Production (image plus légère)
FROM node:20-alpine

WORKDIR /app

# On copie uniquement les fichiers compilés et les dépendances de prod
COPY --from=builder /app/build ./build
COPY --from=builder /app/package*.json ./

# On installe uniquement les dépendances de production
RUN npm install --omit=dev

# Commande de démarrage
CMD ["node", "build/index.js"]
