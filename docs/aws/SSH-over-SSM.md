# SSH over SSM

用标准 `ssh` 命令连接 EC2，但**不走 22 端口、不需要公网 IP**，而是由 SSM 把 SSH 连接隧道化。`rsync`、`scp`、VS Code Remote-SSH、JetBrains Gateway 因此都能直接用。前置条件见 [SSM 连接 EC2](./SSM连接EC2.md#前置准备)。

> 和"直接在浏览器式终端里操作"不同，这种方式**仍然需要 SSH 密钥对**：本地有私钥、实例 `~/.ssh/authorized_keys` 里有对应公钥。SSM 只取代网络通道，不取代 SSH 身份认证。

## 为什么 `aws login` 了还要 pem

两者认证的对象不同：`aws login` 认证「你 vs AWS」，pem 认证「你 vs 实例操作系统」。AWS 再信任你，也没法替 `sshd` 决定让谁登录——就像门禁卡能让你进小区，但开家门还得有钥匙。

![SSH over SSM 的两层认证流程](./ssh-two-layer.svg)

| 凭证               | 认证对象         | 解决什么            |
| ---------------- | ------------ | --------------- |
| `aws login` 临时凭证 | 你 vs AWS     | 能否建立 SSM 隧道连到实例 |
| pem 私钥           | 你 vs 实例 sshd | 连上后能否登录为某个用户    |

所以[端口转发](./SSM端口转发.md)和[直接拿终端](./SSM连接EC2.md#免-ssh-拿实例终端)不需要 pem：前者只转发字节流，后者由 SSM 直接给 shell、没走 sshd。只有真正的 `ssh` 连接两样都少不了。

## 配置

```ssh-config
# ~/.ssh/config
Host api-prod
  HostName i-xxxxxxxx
  User ec2-user
  IdentityFile ~/.ssh/prd.pem
  ProxyCommand aws ssm start-session --target %h --document-name AWS-StartSSHSession --parameters portNumber=%p --region <region>
```

```sh
ssh api-prod
```

## 要点

- `HostName` 填**实例 ID**（不是 IP），`%h` 会被替换成实例 ID 传给 `--target`；`%p` 是本 ssh 连接用的临时端口。
- 私钥权限必须是 `600`：`chmod 600 ~/.ssh/prd.pem`，否则报 `Permissions are too open`。
- 和 ssh-agent 里其他 key 冲突时，加一行 `IdentitiesOnly yes` 强制只用 `IdentityFile` 指定的这把。
- `ProxyCommand` 依赖本机的 `aws` 和 `session-manager-plugin` 在 `PATH` 里（GUI 启动的 IDE 可能读不到 shell 的 PATH，见下方排错）。
- 多 profile 时在 ProxyCommand 里补 `--profile xxx`：`ProxyCommand aws ssm start-session --profile xxx --target %h ...`。
- 实例上仍要有对应的公钥，且该用户能登录（`ec2-user` 是 Amazon Linux 的默认用户，Ubuntu 是 `ubuntu`）。

## 常见问题

| 现象                                  | 原因 / 处理                                                                         |
| ----------------------------------- | ------------------------------------------------------------------------------- |
| `Permissions are too open`          | `chmod 600 ~/.ssh/prd.pem`                                                      |
| `Permission denied (publickey)`     | 实例 `~/.ssh/authorized_keys` 没对应公钥；或 agent 里 key 太多，加 `IdentitiesOnly yes`       |
| `SessionManagerPlugin is not found` | 插件未装，或 IDE 的 PATH 里没有：`brew install --cask session-manager-plugin`；GUI 应用可从终端启动 |
| 连接很慢 / 卡在 `ProxyCommand`            | 凭证过期，先 `aws login`；`aws configure list` 确认凭证类型显示为 `login`                       |
| `TargetNotConnected`                | 实例 SSM Agent 离线，或 IAM / 区域不对                                                    |

## 参考

- [通过 SSM 隧道使用 SSH](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html#sessions-ssh)
- [安装 Session Manager 插件（macOS）](https://docs.aws.amazon.com/systems-manager/latest/userguide/install-plugin-macos-overview.html)
