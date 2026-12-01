##### 成员只能是对象，而不能是其他类型的值

```javascript
const a = [[1, 2], [3, 4]];
const b = [3, 4];

// WeakSet {[1, 2], [3, 4]}
console.log(new WeakSet(a));

// 注意是成员，而不是自身
// TypeError: Invalid value used in weak set
console.log(new WeakSet(b));


let myWeakSet = new WeakSet();

myWeakSet.add(1); //TypeError: Invalid value used in weak set
myWeakSet.add("some text"); // TypeError: Invalid value used in weak set
myWeakSet.add(Symbol()) // TypeError: Invalid value used in weak set
```

##### 没有size属性，没有办法遍历它的成员

- 成员都是弱引用，随时可能消失，遍历机制无法保证成员的存在，很可能刚刚遍历结束，成员就取不到了
- WeakSet没有存储当前对象的列表。 正因为这样，WeakSet 是不可枚举的

```javascript
let ws = new WeakSet();

console.log(ws.size); // undefined
console.log(ws.forEach); // undefined

// TypeError: ws.forEach is not a function
ws.forEach((item) => { console.log('WeakSet has ' + item)})

// TypeError: ws is not iterable
for (let i of ws) {
    console.log(i);
}
```

##### 弱引用测试

###### Node

```javascript
// 手动执行垃圾回收机制
node --expose-gc

// 手动执行一次垃圾回收，保证获取的内存使用状态准确
global.gc();

// 查看内存占用的初始状态，heapUsed 为 2M 左右
process.memoryUsage();


let ws = new WeakSet();
let arr = [new Array(5 * 1024 * 1024)]

ws.add(arr)

global.gc();

// 查看内存占用状态，heapUsed 为 42M 左右
process.memoryUsage();

// 清除变量 arr 的引用
// 但没有手动清除 WeakSet 对它的引用
arr = null

// 再次执行垃圾回收
global.gc();

// 查看内存占用状态，heapUsed回到 2M 左右
process.memoryUsage();
```

###### 浏览器

```javascript
<div id="target">target</div>
<div id="remove">remove</div>
<div id="check">check</div>


let myWeakset = new WeakSet();

document.getElementById('target').addEventListener('click', function () {
    myWeakset.add(document.getElementById('target'))
    console.log(myWeakset);
}, false);

document.getElementById('remove').addEventListener('click', function () {
    document.getElementById('target').remove()
}, false);

document.getElementById('check').addEventListener('click', function () {
    console.log(myWeakset);
}, false);

//当remove之后，myWeakset会置空 {}
```

