```shell
# 选择Node.js镜像作为基础镜像（选择适合的版本，例如 22）
FROM node:22

# 设置工作目录（docker镜像中）
WORKDIR /app

# 复制文件夹中的 package.json 和 package-lock.json 到 /app
COPY foldername/package*.json ./

# 安装项目依赖
RUN npm install

# 复制项目所有文件到工作目录
COPY foldername/ ./

# 暴露应用运行的端口
EXPOSE 3000

# 启动命令（假设你的启动脚本是 npm start）
CMD ["npm", "start"]
```

构建镜像
```sh
docker build -t node-app:latest .
```

发布私有化镜像（需在docker hub手动设置为private）
```sh
docker login
docker build -t username/imageName:latest .
docker push username/imageName:latest
```

进入容器内部
```sh
docker run -it node-app:latest /bin/bash
```

运行
```sh
docker run -d -p 3000:3000 --name app-container node-app:latest
// 数据持久化（容器停止或删除，数据仍然存储在主机上）
docker run -d -p 3000:3000 --name app-container -v /db_data:/var/lib/postgresql/data/pgdata node-app:latest
```

查看日志
```sh
docker ps
docker logs CONTAINER ID 或者 node-app-container 
```


Docker 构建镜像是分层执行的，每条指令都会生成一个缓存层。如果 package*.json 文件没有变化，Docker 会复用之前的缓存层，直接跳过依赖安装步骤，从而加快构建速度。因为依赖文件通常不会频繁变动。
而代码文件（比如 src/ ）会经常修改，所以先拷贝 package*.json，然后运行 npm install，可以最大化提高缓存的利用率。