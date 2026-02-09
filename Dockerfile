FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY app.js ./
COPY tasks.js ./
COPY public/ ./public/

EXPOSE 3000

CMD ["npm", "start"]