**npm本地依赖管理**
- 项目中添加模块
	- `yalc add xxx`
- 项目中删除模块
	- `yalc remove xxx`
- 检查项目中依赖的本地模块
	- `yalc check`
- 模块版本发布
	- yalc push --sig
		- sig是为了能触发重新编译
		- https://stackoverflow.com/questions/71030561/webpack-doesnt-pick-up-local-node-modules-updates


https://github.com/wclr/yalc