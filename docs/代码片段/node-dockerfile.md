```sh
FROM xxxx/library/centos:7.3
ARG VERSION=8.11.1
USER root

RUN mkdir -p /export/servers && curl -SL https://nodejs.org/dist/v8.11.1/node-v8.11.1-linux-x64.tar.xz | tar -xJf - -C /export/servers/

RUN ln -s /export/servers/node-v${VERSION}-linux-x64 /export/servers/node

#config node
ENV NODE_HOME=/export/servers/node
ENV PATH=$NODE_HOME/bin:$PATH
ENV NODE_PATH=$NODE_HOME/lib/node_modules

RUN chown -R admin:admin /export/servers/node-v${VERSION}-linux-x64\
    && echo 'export NODE_HOME=/export/servers/node' >>/etc/profile && echo 'export PATH=$NODE_HOME/bin:$PATH' >>/etc/profile && echo 'export NODE_PATH=$NODE_HOME/lib/node_modules' >>/etc/profile && npm i cnpm -g
```

