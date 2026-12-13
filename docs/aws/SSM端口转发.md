# SSM 端口转发

把实例上的服务端口映射到本地，然后像连本地服务一样用客户端连接。流量走 SSM 加密通道，实例无需公网 IP、安全组无需放开服务端口。前置条件见 [SSM 连接 EC2](./SSM连接EC2.md#前置准备)。

## 转发到实例本机

把目标实例（`i-xxxxxxxx`）上监听的 **6379** 映射到本地 **16379**：

```sh
aws ssm start-session --target i-xxxxxxxx \
  --document-name AWS-StartPortForwardingSession \
  --parameters '{"portNumber":["6379"],"localPortNumber":["16379"]}' \
  --region ap-northeast-1
```

看到 `Waiting for connections...` 即隧道就绪，**这个终端要保持开着**。另开一个终端验证：

```sh
redis-cli -h 127.0.0.1 -p 16379 ping   # 返回 PONG 即通
nc -z 127.0.0.1 16379                  # 没装 redis-cli 时至少确认端口已监听
```

> `AWS-StartPortForwardingSession` 转发的是**实例本机**端口：服务必须监听在实例上（`127.0.0.1` 也可以）。如果服务在别的机器，用下面的 `ToRemoteHost`。

用完在**跑隧道的那个终端**按 `Ctrl+C` 关闭。隧道只监听 `127.0.0.1`，本机之外访问不到。

## 转发到 VPC 内其他主机

如果 Redis / RDS / 内网 Web 服务在另一台机器上，换成 `ToRemoteHost` 文档（需要 SSM Agent ≥ **3.1.1374.0**）：

```sh
aws ssm start-session --target i-xxxxxxxx \
  --document-name AWS-StartPortForwardingSessionToRemoteHost \
  --parameters '{"host":["redis.internal.example.com"],"portNumber":["6379"],"localPortNumber":["16379"]}' \
  --region ap-northeast-1
```

这里 `i-xxxxxxxx` 只是**跳板实例**（负责转发），真正的目标是 `host` 字段。跳板实例必须能解析并连通目标主机的该端口。

## 常用参数

下面这些是替换到上面命令里的 `--parameters` 片段（不要单独执行）：

```sh
# MySQL（本地 13306）
'{"portNumber":["3306"],"localPortNumber":["13306"]}'

# PostgreSQL（本地 15432）
'{"portNumber":["5432"],"localPortNumber":["15432"]}'

# Windows 远程桌面（本地 13389）
'{"portNumber":["3389"],"localPortNumber":["13389"]}'
```

指定 profile：`aws ssm start-session --target i-xxxxxxxx --profile prod ...`（其余参数照常补齐）。

## 常见问题

| 现象 | 原因 / 处理 |
| --- | --- |
| 隧道起来了，客户端连不上 | 实例上服务没监听该端口，或只监听在容器/其他网络命名空间；`ToRemoteHost` 时检查跳板机能否连通目标 |
| 本地端口连不上 | `localPortNumber` 被占用，`lsof -i :16379` 查一下换个端口 |
| `TargetNotConnected` | SSM Agent 离线或版本过低（远程主机转发需 ≥ 3.1.1374.0） |
| `AccessDeniedException` | 当前身份缺少 `ssm:StartSession`，或未被授权使用对应 Session 文档 |

## 参考

- [Session Manager 端口转发](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-port-forwarding.html)
- [启动远程主机端口转发会话](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html#sessions-remote-port-forwarding)
