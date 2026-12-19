FROM node:22-slim

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY auth.js db.js sim.js campaign.js index.js ./
COPY index.html ./public/index.html

ENV NODE_ENV=production
ENV PORT=3000
ENV DATA_DIR=/data
ENV TRUST_PROXY=1

EXPOSE 3000

CMD ["node", "index.js"]
