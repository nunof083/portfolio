# Étape 1 : Construction
FROM node:20-alpine AS builder

WORKDIR /app

# Copie des fichiers de dépendances
COPY package*.json ./

# Installation des dépendances
RUN npm install

# Copie du code source
COPY . .

# Construction de l'application
RUN npm run build

# Étape 2 : Serveur Web (Nginx)
FROM nginx:alpine

# Copie des fichiers buildés vers le dossier de Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Copie de la configuration Nginx (optionnel, pour gérer le routing React)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exposition du port 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
