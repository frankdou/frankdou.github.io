##### CommonJS

- 一般指Node.js的版本
  - 后期browserify可以将CommonJS模块打包为浏览器可以运行的文件
- 每个文件是一个模块，每个模块有独立的作用域
- 通过require方法来**同步**加载依赖的其他模块，意味着阻塞加载
- module对象有loaded属性，用来记录模块是否被加载过
  - 第一次加载、执行后会被设置为true，然后运行结果被缓存
  - 再次加载，将不会执行模块代码，直接读取缓存结果

##### 缺点

无法直接运行在浏览器环境下，必须通过工具转换

##### exports与module.exports区别
![diff](/js/exports.png)
###### exports、module.exports指向同一个内存地址
```javascript
var module = {
	exports: {}
}
var exports = module.exports
```

```javascript
// index.js
module.exports.same =  module.exports === exports

// test.js
const mod = require('./index.js')

console.log(mod) // { same: true }
```

```javascript
exports.a = 1
exports.b = 2
module.exports.c = 3

输出{ a: 1, b: 2, c: 3 }
```

###### exports只能添加属性，不能直接赋值

改变对象的属性值会对两者都起效，但是如果直接对 exports 赋值 就会导致两者不再指向同一个内存地址

```javascript
exports.a = {
	a: 1
}

//{ a: { a: 1 } }

exports = {
 a: 3
}
exports.b = 2;

//{}
```

###### 避免module.exports、exports不恰当的混用

```javascript
// mod.js
exports.a = 1
module.exports = {
    b: 2
}
module.exports.c = 3

// mod.js
module.exports = {
    b: 2
}
// 上边的操作导致module.exports !== exports，故不能输出a
exports.a = 1
module.exports.c = 3


// 均输出{ b: 2, c: 3 }
```

