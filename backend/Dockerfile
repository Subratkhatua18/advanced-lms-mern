FROM node:18-alpine

WORKDIR /usr/src/app

COPY package.json package-lock.json* ./
RUN npm install --production

COPY . .

# Create uploads folder
RUN mkdir -p uploads

EXPOSE 5000
CMD ["node", "server.js"]
