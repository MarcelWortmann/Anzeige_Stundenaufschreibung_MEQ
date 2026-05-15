FROM node:22-alpine AS build
ARG c=production
WORKDIR /app
COPY ./anzeige-stundenaufschreibung-meq-frontend/package*.json ./anzeige-stundenaufschreibung-meq-frontend/
RUN cd anzeige-stundenaufschreibung-meq-frontend && npm ci
COPY ./libs ./libs
COPY ./anzeige-stundenaufschreibung-meq-frontend ./anzeige-stundenaufschreibung-meq-frontend
RUN cd anzeige-stundenaufschreibung-meq-frontend && npx ng build -c $c

FROM nginx:alpine
RUN rm /etc/nginx/conf.d/default.conf && rm /etc/nginx/nginx.conf
COPY ./anzeige-stundenaufschreibung-meq-frontend/nginx/nginx.conf /etc/nginx/nginx.conf
COPY ./anzeige-stundenaufschreibung-meq-frontend/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/anzeige-stundenaufschreibung-meq-frontend/dist/anzeige-stundenaufschreibung-meq-frontend/browser /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
