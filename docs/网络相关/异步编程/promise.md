#### Promise

##### 三种状态

- pending
- resolved
- rejected

##### 其他方法

- all：都resolved
- race：采用第一个返回结果的promise的值作为它的值
- allSettled：每一个promise都完成，无论是resolved或被rejected

##### 构造函数内部的代码是立即执行的

```javascript
new Promise((resolve, reject) => {
  console.log('1') 
  resolve('3')
}).then(value => {
  console.log(value);
})
console.log('2')

=> 
1
2
3
```

##### then中使用了return，return的值会被Promise.resolve()包装

```javascript
Promise.resolve(1).then(res => {
  console.log(res) // => 1
  return 2 // 会包装为Promise.resolve(2)
}).then(res => {
  console.log(res) // => 2
})

=> 
1
2
```

##### 每个链式调用的开端会首先依次进入微任务队列

```js
let p = Promise.resolve();

p.then(() => {
  console.log("then1");
  Promise.resolve().then(() => {
    console.log("then1-1");
  });
}).then(() => {
  console.log("then1-2");
});

p.then(() => {
  console.log("then2");
});

// then1
// then2
// then1-1
// then1-2
```

##### `then` 每次都会返回一个新的 Promise，此时的 `p` 已经不是 `Promise.resolve()` 生成的，而是最后一个 `then` 生成的，因此 `then3` 应该是在 `then2` 后打印出来的。

```js
let p = Promise.resolve().then(() => {
  console.log("then1");
  Promise.resolve().then(() => {
    console.log("then1-1");
  });
}).then(() => {
  console.log("then2");
});

p.then(() => {
  console.log("then3");
});

// then1
// then1-1
// then2
// then3
```

refs:

https://mp.weixin.qq.com/s?__biz=Mzg4MTYwMzY1Mw==&mid=2247496495&idx=1&sn=e5d53198fd482b5fe7dce23060983e26
