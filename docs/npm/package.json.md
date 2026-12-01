##### version版本号
- 普通
  - MAJOR
  - MINOR
  - PATCH
- alpha、beta
  - 2.0.0-alpha.45
  - 2.0.0-beta.1
###### 早期版本patch更新的办法
https://stackoverflow.com/questions/24691314/npm-publish-patch-for-earlier-major-version
```shell
cd project
git checkout old-branch
grep version package.json
  "version": "1.0.5",
[make changes]
git commit
npm version patch
grep version package.json
  "version": "1.0.6",
npm publish --tag old-version
```


##### engines

node版本指定

```json
"engines": {"node": ">=0.4.0"}
```



##### 依赖

- dependencies
  - 项目运行所依赖的模块
- devDependencies
  - 只在开发环境中所依赖的模块
- peerDependencies
  - 框架、库等公共模块所依赖的模块、版本信息
- optionalDependencies
  - 非强依赖的模块

##### 程序入口

```json
{
  "main": "lib/index.js",
}
```

##### 命令行工具入口

```json
"bin": {
	"eslint": "./bin/eslint.js"
},
```

##### 发布文件配置

```json
"files": [
    "LICENSE",
    "README.md",
    "bin",
    "conf",
    "lib",
    "messages"
],
```

##### 脚本配置

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview"
},
```

##### config

可通过`process.env.npm_package_config_port`进行获取

```json
{
  "config" : { "port" : "8080" }
}
```

##### private

将 `private` 属性设置为 `true`，npm将拒绝发布它。防止一个私有模块被无意间发布出去

##### publishConfig

发布模块时更详细的配置

```json
"publishConfig": {
	"registry": "https://registry.npmjs.org/"
},
```

##### 依赖模块，版本依赖问题处理
###### npm
minimist，1.2.5版本存在问题，commitizen@4.2.4版本依赖该模块，覆写依赖模块版本
```json
"overrides": {
	"commitizen@4.2.4": {
		"minimist": "1.2.6"
	}
}
```
yarn
```json
"resolutions": {
    "@storybook/react-docgen-typescript-plugin": "1.0.6--canary.9.cd77847.0"
}
```

##### type: "module"
`.js`的文件被视作ESM，`.cjs`视作CommonJS。
反之，如果没添加该配置，`.js`被视作CommonJS，`.cjs`视作ESM。
