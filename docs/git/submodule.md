初始化、拉取子仓库代码
```
git submodule update --init --recursive
git submodule update --init --recursive 某个子仓库的名称
```
拉取所有子仓库的上游更改
```
git submodule update --remote
```
拉取某个子仓库的更改
```
git submodule update --remote 某个子仓库的名称
```