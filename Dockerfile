FROM node:22-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY server ./server
COPY public ./public
ENV NODE_ENV=production PORT=3000 DATA_DIR=/data TRUST_PROXY=1
# 계정 데이터(SQLite)가 저장되는 위치. 반드시 볼륨(영구 디스크)을 연결하세요.
VOLUME /data
EXPOSE 3000
USER node
CMD ["node", "server/index.js"]
