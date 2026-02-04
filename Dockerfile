FROM node:alpine

WORKDIR /data

RUN npm install -g json-server

CMD ["json-server", "--watch", "db.json", "--host", "0.0.0.0"]