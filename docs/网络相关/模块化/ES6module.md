

##### ES6module

- 与CommonJS大致类似，导入、导出语句不同
  - export
  - export default
    - 只能有一个
    - 输出一个名为default的变量
- import、export作为保留关键字
  - CommonJS中module不属于保留关键字
- 自动开启严格模式
- 设计思想是尽量的静态化，编译时确定模块的依赖关系、输入和输出的变量

##### 优点

浏览器能够最优化加载模块，比使用库更有效率

##### 缺点

部分浏览器和平台的兼容性问题

```javascript
// modules.js
const name = 'square';
const draw = () => {};

// 命名导出
export const age = 18;
// 多命名导出
export { name, draw };
// 默认导出，只能有一个
export default () => {}


// import.js
import {age, name, draw } from './modules.js'
import func from './modules.js'

console.log(age);
console.log(name);
console.log(draw);
console.log(func);

18
square
[Function: draw]
[Function: default]
```

