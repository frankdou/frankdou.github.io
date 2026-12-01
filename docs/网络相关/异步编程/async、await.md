>  ES7语法，用同步的思维来解决异步问题

- await关键字只能在async函数中使用
- await后面的函数运行后必须返回一个Promise对象才能实现同步的效果
- 通过try/catch来捕获异常

##### async是一个通过异步执行并隐式返回 Promise 作为结果的函数

```javascript
async function foo() {
  console.log(1)
  let a = await 100
  console.log(a)
  console.log(2)
}
console.log(0)
foo()
console.log(3)

=> 
0
1
3
100
2
```

##### 并发

```js
// 写法一
let [foo, bar] = await Promise.all([getFoo(), getBar()]);

// 写法二
let fooPromise = getFoo();
let barPromise = getBar();
let foo = await fooPromise;
let bar = await barPromise;

// 动态请求
const result = await Promise.all(ids.map((id) => {
	return fetchData(id);
}));

console.log(result); 
```