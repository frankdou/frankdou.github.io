##### 统计某个分支commit之间的提交记录
```shell
git log 分支名 commitId..commitId --oneline --no-merges > commits.md
```
##### 取消本地最新的commit
```shell
git reset --soft HEAD^
```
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