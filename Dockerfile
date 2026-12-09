FROM node:24-alpine

WORKDIR /app/admin-public
COPY package.json yarn.lock .yarnrc.yml ./
RUN corepack enable && yarn install --immutable

COPY . ./
EXPOSE 5173

CMD ["yarn", "dev", "--host", "0.0.0.0"]
