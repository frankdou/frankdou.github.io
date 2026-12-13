##### 切换远程branch
```shell
git checkout --track origin/分支名
```
##### 创建新branch，避免手动track
```shell
git checkout -b 分支名
git push -u origin 分支名
```
##### 查看所有远程branch
```shell
git branch -r
```
##### 删除远程仓库维护的分支
```shell
git push --delete origin xxx
```
##### 删除所有已经不在远程仓库维护的分支
```shell
git fetch -p ; git branch -r | awk '{print $1}' | egrep -v -f /dev/fd/0 <(git branch -vv | grep origin) | awk '{print $1}' | xargs git branch -D
```
##### 删除本地除了master以外的分支
```shell
git branch | grep -v "master" | xargs git branch -D 
```
##### 设置仓库地址
```shell
git remote add origin git@github.com:User/UserRepo.git
```