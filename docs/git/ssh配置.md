###### 生成密钥（在 `~/.ssh` 目录下操作）
```shell
# -t 类型  -f 文件名  -C 注释（引号必须是英文半角，中文引号会导致命令解析出错）
ssh-keygen -t ed25519 -f ~/.ssh/id_personal -C "your-email@example.com"
ssh-keygen -t ed25519 -f ~/.ssh/id_work -C "your-email@example.com"
```
推荐 `ed25519`；若需兼容老旧主机再加 `-t rsa -b 4096`。生成后得到私钥 `id_personal` 和公钥 `id_personal.pub`，**私钥绝不外传**。

###### 多账号共存的 `~/.ssh/config`（关键）
同一台机器连多个 GitHub 账号，靠 **Host 别名**区分。要点：
- `Host` 后面的别名随便起，clone 时用 `git@别名:...`；
- `HostName` 才是真实域名；
- `User` 对 GitHub 固定写 `git`；
- 每个 Host 都要 `IdentityFile` + `IdentitiesOnly yes`（见下方说明，缺了 `IdentitiesOnly` 就会身份错配）。

```shell
# 账号 A —— 直接用默认域名做别名
Host github.com
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_personal
    IdentitiesOnly yes

# 账号 B —— 自定义别名，HostName 仍指向 github.com
Host work
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_work
    IdentitiesOnly yes
```

###### `IdentitiesOnly yes` 和 `ssh-add` 各管什么（不是都必须）
- `ssh-add ~/.ssh/id_work`：把私钥加载进 ssh-agent（内存钥匙串）。作用只是**省事**——私钥若在生成时设了密码，加载后连接时 agent 自动应答，不用每次输入；还可免除每次指定 key。它只决定「agent 里有哪些 key 可用」，**不决定用哪一把**。
- `IdentitiesOnly yes`：SSH config 开关，作用是**精准**——告诉 SSH「这个 Host 只准用 `IdentityFile` 指定的这把，别去 agent 里挨个试」。它决定「用哪一把」，**不负责让 key 常驻内存**。

结论：
- 要让**多账号自动匹配**，config 里的 `IdentityFile` + `IdentitiesOnly yes` 是必需的，不依赖 agent（SSH 直接从磁盘读私钥）。
- `ssh-add` 只是「免输私钥密码」的可选便利，可不做。
- 只有 `ssh-add` 而没有 `IdentitiesOnly`，正是身份错乱的常见原因：agent 里有多把 key 时，SSH 会逐个尝试，谁先认证成功就用谁，可能认成一个对目标仓库**没有写权限**的账号。

###### 添加公钥到对应平台
把 `~/.ssh/id_personal.pub`、`~/.ssh/id_work.pub` 的内容分别加到各自账号的 GitHub → Settings → SSH and GPG keys。

###### 测试连接 / 验证服务
```shell
ssh -T git@github.com        # 期望：Hi <账号A>!
ssh -T git@work              # 期望：Hi <账号B>!
```
`ssh -T` 不申请交互式 shell（GitHub 本来也不提供），但会走完整认证并把识别到的账号名打印出来，是验证「连成了谁」最直接的方式。

再确认每个别名最终生效的配置（不实际连接）：
```shell
ssh -G git@work | grep -E '^(hostname|user|identityfile|identitiesonly) '
```

###### push 报 `Permission ... denied to <某账号>` 怎么排查
现象：能 `pull`，但 `push` 报 `Permission to <owner>/<repo>.git denied to <某账号>.`。
- 根因几乎都是 **SSH 认证成了错误的账号**：那个账号对仓库没有写权限。
- 为什么 pull 能成功？公开仓库读操作不需要写权限，所以身份错了也能读；push 要写权限，才暴露问题。

排查三板斧：
```shell
ssh -T git@github.com                          # 1. 看认证成了谁
ssh -G git@github.com | grep -E 'identityfile|identitiesonly'  # 2. 看是否锁定了正确的 key
git remote -v                                  # 3. 看 remote 用的是哪个别名
```
- 若认证成错误账号：给对应 Host 加 `IdentitiesOnly yes` 并确认 `IdentityFile` 指向正确私钥；或检查 remote URL 是否用了正确的别名。

###### 验证写权限：用 push 的 dry-run（不要用 `ls-remote`）
```shell
git push --dry-run origin <branch>     # 走 remote 别名发起真实连接 + 权限校验，但不传数据
```
身份错配会在这一步直接报 `denied`；通过就说明写权限没问题。

注意：**别用 `git ls-remote` 验证写权限**——那是读操作，公开仓库谁都能读，即使身份错配也会成功，证明不了任何事。

###### 用别名下载 / 指定仓库
```shell
git clone git@work:<owner>/<repo>.git          # 用账号 B 的身份克隆
```
新仓库沿用规则：账号 A 用 `git@github.com:`，账号 B 把域名换成别名 `git@work:`。

refs
- https://gist.github.com/oanhnn/80a89405ab9023894df7
