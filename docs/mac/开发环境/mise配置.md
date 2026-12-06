# mise 多语言版本管理

mise 用于统一管理 Node.js、Python、Go 等开发语言的版本。安装方式见 [开发配置](./开发配置.md)。

## 全局版本

设置全局默认的 Node.js 版本：

```js
mise use --global node@24
```

## 版本文件

### .node-version（Node.js）

在项目中使用 `.node-version` 管理 Node.js 版本，需先启用对应工具：

```sh
# ~/.config/mise/config.toml
mise settings add idiomatic_version_file_enable_tools node
```

### .tool-versions（多语言）

清空工具专属文件识别，改用统一的 `.tool-versions` 文件管理多种语言：

```sh
# ~/.config/mise/config.toml
mise settings add idiomatic_version_file_enable_tools "[]"
```

项目中添加 `.tool-versions` 文件，设置对应语言及版本：

```
python 3.12.0
nodejs 18.17.1
go 1.21.0
pnpm 8.7.0
```

## Shell 激活

zsh 配置中加入：

```sh
eval "$(mise activate zsh)"
```

## 参考

- https://mise.jdx.dev/configuration.html
- https://github.com/jdx/mise/discussions/4345
