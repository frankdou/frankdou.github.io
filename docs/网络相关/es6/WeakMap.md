- 与Map结构类似，用于生成键值对的集合
- 只接受对象作为键名，不接受基本数据类型的值作为键名（比如 Symbol、null）

```javascript
const map = new WeakMap();

// 均为：TypeError: Invalid value used as weak map key
map.set(1, 2)
map.set(Symbol(), 2)
map.set(null, 2)
```

```javascript
const wm = new WeakMap(),
      wm2 = new WeakMap();

const o1 = {},
      o2 = function(){
        console.log('this is o2');
      },
      o3 = global;

//键不能为基本数据类型
//TypeError: Invalid value used as weak map key
wm.set('a', o2);

// value可以是任意值
wm.set(o1, o2); 
wm.set(o2, "azerty");

wm2.set(o3, undefined);

// 键甚至可以是另外一个WeakMap对象
wm2.set(wm, wm); 

//[Function: o2]
console.log(wm.get(o1));
// "azerty"
console.log(wm.get(o2)); 

// undefined
console.log(wm2.get(o3));
// true (即使值是undefined)
console.log(wm2.has(o3)); 
// this is o2
wm2.get(wm).get(o1)()
```

##### 弱引用

键名所引用的对象都是弱引用，即垃圾回收机制不将该引用考虑在内

只要所引用的对象的其他引用都被清除，垃圾回收机制就会释放该对象所占用的内存。也就是说，一旦不再需要，WeakMap 里面的键名对象和所对应的键值对会自动消失，不用手动删除引用

```javascript
const e1 = document.getElementById('foo');
const e2 = document.getElementById('bar');
const arr = [
  [e1, 'foo 元素'],
  [e2, 'bar 元素'],
];

// 不需要 e1 和 e2 的时候
// 必须手动删除引用，否则垃圾回收机制就不会释放e1和e2占用的内存，增加了内存泄漏的风险
arr[0] = null;
arr[1] = null;
```

##### 弱引用测试

###### node

```javascript
//--expose-gc参数表示允许手动执行垃圾回收机制
node --expose-gc

// 手动执行一次垃圾回收，保证获取的内存使用状态准确
> global.gc();
undefined

// 查看内存占用的初始状态，heapUsed 为 4M 左右
> process.memoryUsage();
{ rss: 21106688,
  heapTotal: 7376896,
  heapUsed: 4153936,
  external: 9059 }

> let wm = new WeakMap();
undefined

// 新建一个变量 key，指向一个 5*1024*1024 的数组
> let key = new Array(5 * 1024 * 1024);
undefined

// 设置 WeakMap 实例的键名，也指向 key 数组
// 这时，key 数组实际被引用了两次，
// 变量 key 引用一次，WeakMap 的键名引用了第二次
// 但是，WeakMap 是弱引用，对于引擎来说，引用计数还是1
> wm.set(key, 1);
WeakMap {}

> global.gc();
undefined

// 这时内存占用 heapUsed 增加到 45M 了
> process.memoryUsage();
{ rss: 67538944,
  heapTotal: 7376896,
  heapUsed: 45782816,
  external: 8945 }

// 清除变量 key 对数组的引用，
// 但没有手动清除 WeakMap 实例的键名对数组的引用
> key = null;
null

// 再次执行垃圾回收
> global.gc();
undefined

// 内存占用 heapUsed 变回 4M 左右，
// 可以看到 WeakMap 的键名引用没有阻止 gc 对内存的回收
> process.memoryUsage();
{ rss: 20639744,
  heapTotal: 8425472,
  heapUsed: 3979792,
  external: 8956 }
```

###### 浏览器

```javascript
<div id="target">target</div>
<div id="remove">remove</div>
<div id="check">check</div>

let myWeakmap = new WeakMap();

document.getElementById('target').addEventListener('click', function () {
    myWeakmap.set(document.getElementById('target'), 1111)
    console.log(myWeakmap);
}, false);

document.getElementById('remove').addEventListener('click', function () {
    document.getElementById('target').remove()
}, false);

document.getElementById('check').addEventListener('click', function () {
    console.log(myWeakmap);
}, false);

//当remove之后，WeakMap会置空 {}
```

##### 与Map的区别

- 没有遍历操作（即没有keys()、values()和entries()方法），也没有size属性，因为没有办法列出所有键名
- 无法清空，即不支持clear方法