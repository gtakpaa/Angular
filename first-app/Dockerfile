# FROM nginx:alpine

# RUN rm -rf /usr/share/nginx/html/*

# COPY ./dist/first-app /usr/share/nginx/html

# COPY ./nginx.conf /etc/nginx/conf.d/default.conf

# EXPOSE 80


FROM node:20-alpine AS build

WORKDIR /app
COPY . .
RUN npm install
RUN npm run build



FROM nginx:alpine AS deploy

COPY --from=build /app/dist/first-app/browser /usr/share/nginx/html
COPY ./nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]










