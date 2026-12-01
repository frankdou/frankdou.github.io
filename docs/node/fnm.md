#### 清理nvm

##### 删除node

```sh
rm -rf $NVM_DIR ~/.npm ~/.bower
```

##### 移除homebrew安装的nvm、node

```sh
brew uninstall node
brew uninstall nvm
```

##### 移除~/.zshrc的nvm设置

```sh
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"  # This loads nvm
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"  # This loads nvm bash
```

#### 应用fnm

##### 通过homebrew安装

```sh
brew install fnm
```

##### ~/.zshrc设置

没有该文件，创建即可（mac使用zsh做为默认shell）

```sh
# 根据.node-version or .nvmrc 自动切换node版本
eval "$(fnm env --use-on-cd)"
# 加速下载
export FNM_NODE_DIST_MIRROR=https://mirrors.tuna.tsinghua.edu.cn/nodejs-release/
```