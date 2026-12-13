# SSM 连接 EC2

通过 **AWS Systems Manager Session Manager** 连接 EC2：不用公网 IP、不用开放入站端口、不用维护跳板机，流量走 SSM 加密通道。

三种用法，按需求选：

| 场景 | 方式 | 笔记 |
| --- | --- | --- |
| 本地客户端连实例上的服务（如 Redis） | 端口转发 | [SSM 端口转发](./SSM端口转发.md) |
| 直接拿实例终端 | `aws ssm start-session` | 本篇「免 SSH 拿实例终端」 |
| 用 `ssh` / `scp` / IDE 远程开发 | SSH over SSM | [SSH over SSM](./SSH-over-SSM.md) |

> 注意：前两种**不需要 SSH 密钥**；第三种仍需要密钥对（SSM 只负责网络通道）。

## 前置准备

```sh
# 1. AWS CLI（aws login 需要 >= 2.32.0）
brew install awscli
aws --version

# 2. Session Manager 插件（必须！CLI 只负责发起会话，实际建隧道靠它）
brew install --cask session-manager-plugin
session-manager-plugin --version      # 需 >= 1.2.764.0（旧版将停止支持）

# 3. 登录（浏览器授权，凭证最长 12 小时，CLI 自动刷新）
aws login
aws logout                            # 主动结束会话（需要时才用）
```

> **最常见的坑**：只装了 `awscli`，没装 `session-manager-plugin`，`start-session` 会直接报
> `SessionManagerPlugin is not found`。macOS 用 `--cask` 装的是 AWS 官方签名包，验证安装可直接运行 `session-manager-plugin`。

实例侧需要满足（一般由运维/基础设施保证）：

- 实例已装 SSM Agent 且在线（控制台 EC2 → 实例 → Session Manager 标签页能看到）。
- 实例 IAM 角色带 `AmazonSSMManagedInstanceCore`。
- 实例能出网或已配 VPC Endpoint（`ssm`、`ssmmessages`、`ec2messages`）。
- 安全组**不需要**放开 22 / 6379。

## 免 SSH 拿实例终端

```sh
# 凭证过期时才需要重新登录
aws login

aws ssm start-session --target i-xxxxxxxx --region <region>
```

注意：SSM 默认以 `ssm-user` 身份登录，需要切到业务用户：

```sh
sudo su - ec2-user    # Ubuntu 用 ubuntu
```

## 凭证清理

`aws login` 的凭证和手写的长期 AK/SK 会互相打架：官方明确说明 **shared credentials file 里的静态凭证优先级高于 login 凭证**，所以会出现"登录了却仍在用旧身份"或者 `ExpiredToken` / `AccessDeniedException`。

先用官方给的命令确认当前凭证来自哪里（`TYPE` 列应为 `login`）：

```sh
aws configure list
aws sts get-caller-identity        # 确认当前身份
```

如果 `TYPE` 是 `shared-credentials-file`，就清掉旧凭证：

```sh
# 备份后再删
cp ~/.aws/credentials ~/.aws/credentials.bak 2>/dev/null
rm ~/.aws/credentials

# 同时检查 config 里 [default]（或目标 profile）下有没有残留的
# aws_access_key_id / aws_secret_access_key，有则删掉
cat ~/.aws/config
```

清理后重新 `aws login`，再用 `aws configure list` 确认 `TYPE` 变成 `login`。

> 用 `aws login --profile xxx` 登录的，排查和清理都要带 `--profile xxx`。

## 常见问题

| 现象                                              | 原因 / 处理                                                                 |
| ----------------------------------------------- | ----------------------------------------------------------------------- |
| `SessionManagerPlugin is not found`             | 没装插件：`brew install --cask session-manager-plugin`                       |
| `Unable to locate credentials` / `ExpiredToken` | 凭证过期：`aws login`；或被旧静态凭证覆盖，见「凭证清理」                                      |
| `TargetNotConnected` / 实例不在列表                   | 实例 SSM Agent 未在线、IAM 角色缺失、无法访问 SSM 端点                                   |
| `AccessDeniedException`                         | 当前身份缺少 `ssm:StartSession` 权限，或目标实例未被授权                                  |
| 区域不对 / 找不到实例                                    | 加 `--region <region>`，或 `aws configure set region <region>` |

更具体的排错见各分篇：[端口转发](./SSM端口转发.md#常见问题)、[SSH over SSM](./SSH-over-SSM.md#常见问题)。

## 参考

- [使用控制台凭证登录 AWS CLI（aws login）](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html)
- [aws login 疑难排查](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in-troubleshoot.html)
- [macOS 安装 Session Manager 插件](https://docs.aws.amazon.com/systems-manager/latest/userguide/install-plugin-macos-overview.html)
- [验证插件安装](https://docs.aws.amazon.com/systems-manager/latest/userguide/install-plugin-verify.html)
- [Session Manager 疑难排查](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-troubleshooting.html)
