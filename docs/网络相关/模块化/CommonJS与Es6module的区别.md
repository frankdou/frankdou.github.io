| CommonJS                                                                     | ES6module                                                                    |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **同步加载**，应用于服务端，稳定性要求更高，初始化加载读取本地文件，影响不大 | **异步加载**，主要应用于浏览器，文件下载需要时间，同步方式对渲染有较大影响   |
| 运行时**动态加载**，模块依赖关系建立发生在**运行阶段**                       | **静态编译**，模块依赖关系建立发生在**编译阶段**                             |
| 导入的是**值拷贝**                                                           | **导入、导出的值指向同一个内存地址，是值的引用，所以导入值会跟随导出值变化** |
| 需要整体导出                                                                 | 导入的值只读                                                                 |
|                                                                              | 支持导入变量，效率更高                                                       |
|                                                                              | 可通过静态分析，打包时将dead code排除，减少打包体积                          |
|                                                                              | 编译阶段，发现问题                                                                             |

##### 导入的为值的拷贝

```javascript
// common.js
exports.a = 1

// a.js
let a = require('../common').a
a += 1 => 2

// b.js
let a = require('../common').a
a += 1 => 2
```

##### ES6module导入的变量为原值的引用（**只读**）

```javascript
// es6.js
export let a = 1;
export const add = () => {
    a += 1;
}

// a.js
import { a, add } from '../es6'

a += 1; => Cannot set property a of #<Object> which has only a getter

add()

setTimeout(() => {
    console.log(a);   => 2
}, 2000)

// b.js
import { a } from '../es6'

setTimeout(() => {
    console.log(a);   => 2
}, 2000)
```

##### ES6动态加载模块

```javascript
squareBtn.addEventListener('click', () => {
  import('/js-examples/modules/dynamic-module-imports/modules/square.mjs').then((Module) => {
    let square1 = new Module.Square(myCanvas.ctx, myCanvas.listId, 50, 50, 100, 'blue');
   	...
  })
});
```

refs:
- https://es6.ruanyifeng.com/#docs/module
- https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules#%E5%8A%A8%E6%80%81%E5%8A%A0%E8%BD%BD%E6%A8%A1%E5%9D%97
- https://github.com/mdn/js-examples/tree/master/modules/dynamic-module-imports