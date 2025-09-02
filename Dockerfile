FROM node:lts-slim

#Create app directory
WORKDIR /usr/src/app

COPY package.json /usr/src/app/package.json
COPY yarn.lock /usr/src/app/yarn.lock
RUN yarn install --frozen-lockfile

# Install Java 17 JDK (includes javac + jshell)
RUN apt-get update && apt-get install -y openjdk-17-jdk-headless && rm -rf /var/lib/apt/lists/*

COPY .env  .
COPY .env.development .
COPY .env.production  .
COPY app/ ./app/

# Create uploads directory and fix ownership
RUN mkdir -p /usr/src/app/uploads && \
    useradd -s /bin/bash -m vscode && \
    chown -R vscode:vscode /usr/src/app

USER vscode

HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:5000/ || exit 1

EXPOSE 5000

CMD [ "yarn", "start" ]
