全局node版本
```js
mise use --global node@24
```

使用.node-version管理nodejs版本
```sh
# ~/.config/mise/config.toml
mise settings add idiomatic_version_file_enable_tools node
```

使用.tool-versions管理多种语言的版本
```sh
# ~/.config/mise/config.toml
mise settings add idiomatic_version_file_enable_tools "[]"

# 项目中添加.tool-versions文件，设置对应语言及版本 
python 3.12.0
nodejs 18.17.1
go 1.21.0
pnpm 8.7.0
```

zsh
```sh
eval "$(mise activate zsh)"
```

refs
https://mise.jdx.dev/configuration.html
https://github.com/jdx/mise/discussions/4345