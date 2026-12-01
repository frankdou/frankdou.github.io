##### apply，数组

模拟

```javascript
Function.prototype.myApply = function(ctx, args) {
  // 调用方不是函数，需要抛出异常
  if (typeof this !== 'function') {
    throw new TypeError('Error')
  }
  // ctx是新的调用方
  ctx = ctx || window
  
  // 现在的调用方是greet，将其置于ctx下，让ctx成为调用方
  ctx.fn = this
  
  let result
 
  if (args) {
    // 传递数组参数
    result = ctx.fn(...args)
  } else {
    // 不传递参数
    result = ctx.fn()
  }
  
  delete ctx.fn
  return result
}


function greet(name) {
	console.log(`Hello, ${name}!`, this.name)
}

const person = { name: "Alice" }

// Hello, Bob! Alice
greet.apply(person, ["Bob"]) 
// Hello, 1! Alice
greet.apply(person, ['1', '2']) 
```

##### call，不定量的参数

模拟

```javascript
Function.prototype.myCall = function(ctx) {
  // 调用方不是函数，需要抛出异常
  if (typeof this !== 'function') {
    throw new TypeError('Error')
  }
  // ctx是新的调用方
  ctx = ctx || window
  // this是现在调用的方法
  ctx.fn = this
  // 因为第1个参数是指定的this,所以只截取第1个之后的参数
  const args = [...arguments].slice(1)
  // 执行函数
  const result = ctx.fn(...args)
  // 消除添加的函数
  delete ctx.fn
  return result
}
```

##### bind（es5）

###### 当函数的bind方法被调用时，会创建一个新的函数，第一个参数被指定为新函数的 `this` ，其余参数将作为新函数的参数，供调用时使用

```javascript
this.x = 9;    
var module = {
  x: 81,
  getX: function() { return this.x; }
};

module.getX(); // 81

var retrieveX = module.getX;
retrieveX();
// 返回 9 - 因为函数是在全局作用域中调用的

// 创建一个新函数，把 'this' 绑定到 module 对象
var boundGetX = retrieveX.bind(module);
boundGetX(); // 81
```

###### 模拟（最基础版本）

https://github.com/sisterAn/JavaScript-Algorithms/issues/81

```javascript
Function.prototype.bind = function (ctx) {
    // 调用方不是函数，需要抛出异常
    if (typeof this !== "function") {
      throw new TypeError('Error')
    }
    
    // this是现在调用的方法
    const self = this;
    // 因为第1个参数是指定的this,所以只截取第1个之后的参数
    const args = [...arguments].slice(1)
    
    // 返回一个函数
    return function () {
        // 修改this指向
        return self.apply(ctx, args.concat(...arguments) );
    }
}
```

##### 由于箭头函数没有自己的this指针，通过 call、apply、bind方法调用时，只能传递参数（不能绑定this），他们的第一个参数会被忽略

```js
var adder = {
  base: 1,

  normalAdd: function(a) {
    var f = function(v) {
      return v + this.base;
    }
    var b = {
      base : 5
    };

    return f.call(b, a);
  },

  arrowAdd: function(a) {
    var f = v => v + this.base
    var b = {
      base : 2
    };

    return f.call(b, a);
  }
};

console.log(adder.normalAdd(1))
console.log(adder.arrowAdd(1)) 

// 6
// 2
```

