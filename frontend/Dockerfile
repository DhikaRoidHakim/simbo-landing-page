# syntax=docker/dockerfile:1
# ===== Tahap 1: Build React =====
FROM node:20-alpine AS build

WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --network-timeout 600000

COPY . .

# URL backend. Kosongkan ("") agar frontend memanggil /api relatif
# (di-proxy oleh nginx pada container yang sama — direkomendasikan).
ARG REACT_APP_BACKEND_URL=""
ENV REACT_APP_BACKEND_URL=$REACT_APP_BACKEND_URL

RUN yarn build

# ===== Tahap 2: Sajikan dengan Nginx =====
FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
