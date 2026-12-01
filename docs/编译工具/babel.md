##### Preset

`Preset`就是一些`Plugin`组成的合集

##### Plugin

转译插件


##### @babel/preset-env
- 只编译`ES6+`语法
- 并不提供`polyfill`，但是可以通过**配置**我们代码运行的**目标环境**，从而控制`polyfill`的导入跟语法编译，使`ES6+`的新特性可以在我们想要的**目标环境**中顺利运行
###### modules
默认为`auto`，推荐`false`：讲编译产生的一些辅助函数的引入方式，变成`ES6`的模式引入，以便tree shaking减少代码体积
###### targets
用法与 browserslist类似。可以用来设置我们的代码需要兼容的目标环境
```json
// Babel配置文件
{
    targets: 'ie 10', // 2. 如果presets里面没有设置targets，会来这里查找
    presets: [
        [
            '@babel/preset-env',
            {
                targets: 'ie 9' // 1. 先在这里查找，没的话去顶层targets查找
            }
        ]
    ]
}

// package.json
{
    ...,
    browserslist: [
        'ie 11' // 3. 如果顶层targest里面没有设置，会来这里查找；如果这里也没设置，则为默认值{}
    ]
}
```

##### @babel/plugin-transform-runtime
- `@babel/runtime`跟`@babel/plugin-transform-runtime`两者配合，可以减少打包体积
- 处理`polyfill`如何垫平

##### 原理

分为三个阶段

- Parse
  - 代码输入，解析得到AST
- Transform
  - 对旧AST树进行遍历转译（将新的`js`语法节点转化为浏览器兼容的语法节点），得到新的AST树
- Generator
  - 将新的`AST`转化进行深度遍历从而生成新的代码



##### 建议

- 开发类库时遵守不污染全局，使用`@babel/plugin-transform-runtime`
- 业务开发中使用`@babel/polyfill`，避免增加很多的引入语句，增加包体积


ref:
https://mp.weixin.qq.com/s/LjORsR71fbMEUyT_7ZWC-w