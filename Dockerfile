#LTS of node
FROM node:22.15.0-alpine as development

#container root dir
WORKDIR /app

#
COPY package*.json ./

RUN npm install

#Copy the rest of your application files
COPY . .

#Communication port
EXPOSE 30000

#live app
CMD ["npm" , "start"]



# Build Stage
FROM node:22.15.0-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production Stage
FROM nginx:stable-alpine AS production
# Copy built files
COPY --from=build /app/dist /usr/share/nginx/html
# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]