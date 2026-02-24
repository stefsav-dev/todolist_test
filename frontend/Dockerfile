FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./


RUN npm config set fetch-retry-mintimeout 20000 && \
    npm config set fetch-retry-maxtimeout 120000 && \
    npm install


COPY . .


RUN npm run build


RUN ls -la dist && echo "Vite build completed successfully!"


FROM nginx:alpine


COPY --from=builder /app/dist /usr/share/nginx/html


RUN echo 'server { \
    listen 80; \
    root /usr/share/nginx/html; \
    index index.html index.htm; \
    location / { \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]