# Généré par cicd-setup (stack Node.js). Modifiable : ce fichier n'est jamais réécrit.
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev --no-audit --no-fund
COPY . .
ENV PORT=3000
EXPOSE 3000
CMD ["npm", "start"]
