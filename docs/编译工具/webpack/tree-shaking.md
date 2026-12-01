###### amd、etc
在 CommonJs、AMD、CMD 等旧版本的 JavaScript 模块化方案中，导入导出行为是高度动态，难以预测的
```js
if(process.env.NODE_ENV === 'development'){
  require('./bar');
  exports.foo = 'foo';
}
```

###### esm
- ESM 方案从规范层面规避这一行为，它要求所有的导入导出语句只能出现在模块顶层，且导入导出的模块名必须为字符串常量
- 所以，ESM 下模块之间的依赖关系是高度确定的，与运行状态无关，编译工具只需要对 ESM 模块做静态分析，就可以从代码字面量中推断出哪些模块值未曾被其它模块使用，这是实现 Tree Shaking 技术的必要条件
```shell
import bar from 'bar';
....
```

#####  原理
- 收集模块导出
	- 将模块的所有 ESM 导出语句转换为 Dependency 对象，并记录到 `module` 对象的 `dependencies` 集合
- 标记模块导出
	- 模块导出信息收集完毕后，Webpack会标记出各个模块的导出列表中，哪些导出值有被其它模块用到，哪些没有
- 生成代码
	- 经过前面的收集与标记步骤后，Webpack清楚地记录了每个模块都导出了哪些值，每个导出值又没那块模块所使用。接下来，Webpack 会根据导出值的使用情况生成不同的代码
- 删除 Dead Code
	- 经过前面几步操作之后，模块导出列表中未被使用的值不会定义在 `__webpack_exports__` 对象中，形成一段不可能被执行的 Dead Code 效果
	- 将由Terser、UglifyJS等工具删除这部分无效代码，构成完整的 Tree Shaking 操作

##### 最佳实践
虽然 Webpack自 2.x 开始就原生支持 Tree Shaking 功能，但受限于 JS 的动态特性与模块的复杂性，直至最新的 5.0 版本依然没有解决许多代码副作用带来的问题，使得优化效果并不如 Tree Shaking 原本设想的那么完美。所以需要使用者有意识地优化代码结构，或使用一些补丁技术帮助 Webpack 更精确地检测无效代码，完成 Tree Shaking 操作

- 不必要的赋值操作，无效应用
- 禁止 Babel 转译模块导入导出语句
	- Babel 提供的部分功能特性会致使 Tree Shaking 功能失效，例如 Babel 可以将 `import/export` 风格的 ESM 语句等价转译为 CommonJS的模块化语句，但该功能却导致 Webpack 无法对转译后的模块导入导出内容做静态分析
	- 在 Webpack 中使用 `babel-loader` 时，建议将 `babel-preset-env` 的 `moduels` 配置项设置为 `false`，关闭模块导入导出语句的转译
- 优化导出值的细颗粒度和原子性
- 使用支持 Tree Shaking 的包
  - 使用 lodash-es 替代 lodash ，或者使用 babel-plugin-lodash 实现类似效果


Refs:
https://mp.weixin.qq.com/s/3uLyEL3hfytyQ9PiVojIsw

