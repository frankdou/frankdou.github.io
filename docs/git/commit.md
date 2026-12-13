##### 统计某个分支commit之间的提交记录
```shell
git log 分支名 commitId..commitId --oneline --no-merges > commits.md
```
##### 取消本地最新的commit（reset 三种模式）
`HEAD^` = 上一次提交（等价 `HEAD~1`），也可直接写 commit hash。三种模式只差在「被撤销那次提交的改动留在哪里」：

| 命令 | 改动去向 | 用途 |
|---|---|---|
| `git reset --soft HEAD^` | 留在暂存区（已 staged） | 撤销提交但保留改动、合并多个 commit、重写后再提交 ← 最安全 |
| `git reset HEAD^`（默认 mixed） | 退回工作区（未暂存） | 撤销提交并取消暂存，想重新挑选提交内容 |
| `git reset --hard HEAD^` | 彻底丢弃 | 确定不要这些改动了（**不可恢复**，慎用） |
```shell
git reset --soft HEAD^
```
注意：已 push 的提交别随便 reset——reset 只动本地指针，会造成与远端历史分叉，之后 push 需要 `--force`。反悔可用 `git reflog` 找回被撤销的 commit hash 再 reset 回去；只有 `--hard` 撤销的那一步最难找回。
##### 撤回某个commit提交
```shell
git revert --strategy resolve <commit>
```
##### 修改本地commit信息
```shell
git commit --amend
```
##### 撤销commit
```shell
git reset --hard <sha1-commit-id>
```
##### 恢复某个commit
```shell
git cherry-pick <sha1-commit-id>
```
##### 修改已提交commit作者信息
```shell
git commit --amend --author="aaa <xxx@gmail.com>" --no-edit
```
##### reflog
所有的git变动记录查找（包括被删的commit）https://w3c.hexschool.com/git/10bf7677
```shell
git reflog
git reset 4e79205 --hard
```
##### 撤回特定commit的特定文件
https://stackoverflow.com/questions/215718/how-do-i-reset-or-revert-a-file-to-a-specific-revision