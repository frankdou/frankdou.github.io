使用Antd等社区组件，存在bug不能及时处理，特性不能支持的状况，通常会通过这两种方式解决
- 高阶组件封装处理
- 修改源码

确定要修改的组件库
```js
pnpm patch antd
```

执行后，pnpm会复制相关代码，至临时文件夹以供编辑
```js
/private/var/folders/xxxxxxx
```

在临时文件夹修改完组件后，执行命令，保存修改结果
```js
pnpm patch-commit '/private/var/folders/xxxxxxx'
```

ps：
- 使用vite，注意使用`rm -rf node_modules/.vite` 清理缓存
- 需要锁定组件具体版本，以免编译失败
```json
"pnpm": {
	"patchedDependencies": {
		"antd@x.x.x": "patches/antd@x.x.x.patch"
	}
}
```
- 还可以通过overrides调整下载地址
```
"pnpm": {
	"overrides": {
		canvas: "npm:@napi-rs/canvas@1.0.0"
	}
}
```
