Module Federation（模块联邦）是一种微前端实现方式，它允许应用程序在运行时按需加载远程代码和依赖项。加载粒度可以更细。


关键点：
- 没有沙箱隔离，与宿主环境共用一个window环境
	- 公共lib，需要共享以及版本
- 加载时只加载目标组件及其相关的内容
- 无需改变项目结构，和普通组件使用方式一致（远程加载）
- 去中心化：一个项目既可以为组件提供方，也可以为消费方

###### 重要的概念
###### Remote
作为模块提供者，对外导出模块，被 Host 引用
```js
new ModuleFederationPlugin({
    name: "component_app",
    filename: "remoteEntry.js",
    exposes: {
      "./Button":"./src/Button.jsx",
    },
    shared: ["react", "react-dom"]
})
```

###### Host
作为模块消费者，可以动态加载 Remote 提供的模块
```js
new ModuleFederationPlugin({
    name: "main_app",
    remotes: {
	    // 模块别名: 文件地址
        "component-app":"remote_url"
    },
    shared: ["react", "react-dom"]
})

```
在项目中引入共享模块 `Button`（以上面Remote导出的模块为例，在Host项目中使用），由于是异步模块，所以需要使用 `import()` 来引用
```js
React.lazy(() => import('component-app/Button'))
```

###### Share
Remote、Host可以共享相同的依赖，避免重复打包，减少包体积

ref：
- https://mp.weixin.qq.com/s/TbReIBW2-ZP8ePL9YPJyHA
- https://mp.weixin.qq.com/s/V3Po_gDIBjQC_cILOK4Jrw