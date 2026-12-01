在 macOS 上，用轻量虚拟机运行 Docker的工具。
- 轻量化
- 支持CLI
### 安装
```sh
brew install colima docker docker-compose

// 确认
which colima
colima version

// 启动 Colima
brew services start colima
// 或者
colima start

// 启动后检查
colima status
docker context ls
docker ps

// 把 Docker CLI 切到 Colima
docker context use colima
```
### 日常操作
```sh
// 开发
colima start

// 将Docker CLI的默认连接目标切换为Colima
docker context use colima

// 开发结束，省资源
colima stop

// 强制停止，清理残留状态
colima stop --force


```
