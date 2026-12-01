打包nodejs代码及前端静态代码为单独可执行文件。

bun.js
```sh
bun build --compile --target=bun-darwin-arm64 index.js --outfile app
```
优点
- 编译速度很快
缺点
- 静态资源打包支持弱，需要显式的写代码支持

vercel/pkg
```json
...
"scripts": {
	...
	"build": "pkg ."
},
"pkg": {
	"targets": [
		"node18-win-x64"
	],
	"assets": [
		"public/**/*",
		".env"
	]
},
...
```
优点
- 编译结构，windows也支持的很好
缺点
- 不再维护
- [https://github.com/yao-pkg/pkg](https://github.com/yao-pkg/pkg) (active fork of pkg)

single-executable-applications
优点
- 官方支持
缺点
- 目前问题还较多
