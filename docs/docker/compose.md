docker compose 的价值在于：**把项目依赖的服务配置成一份可复用、可共享、可一键启动的开发环境定义**

- 不用手写一长串 docker run ...
- 端口、用户名、数据库名都固定在项目里
- 换台机器、换个人协作，都能用同一套配置
- 以后加其他服务，方便一起管理

### 配置示例

docker-compose.yml
```yml
services:
  postgres:
    image: postgres:17-alpine
    container_name: text-crud-app-postgres
    environment:
      POSTGRES_DB: text_crud_app
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres -d text_crud_app"]
      interval: 5s
      timeout: 5s
      retries: 5

volumes:
  postgres_data:

```


```sh
// 启动名为 postgres 的服务， -d 的意思为detached mode，后台运行。
docker compose up -d postgres

// 把这个 compose 项目整体停掉并清理相关资源
docker compose down

// 连 volume 一起删掉，重置数据库
docker compose down -v

// 对特定文件的特定服务启动或停止
docker compose -f compose.dev.yml stop postgres

docker compose -f compose.dev.yml start postgres
```