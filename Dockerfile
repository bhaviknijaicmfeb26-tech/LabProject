FROM node:20-alpine

WORKDIR /app

COPY package*.json /app

COPY . .

RUN npm install

ENTRYPOINT npm

CMD ["run" , "dev" , "--","--host" ,"0.0.0.0"]

