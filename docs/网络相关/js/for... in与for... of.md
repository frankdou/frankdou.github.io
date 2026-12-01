- for...in用于可枚举数据，对象、数组、字符串
- for...of用户可迭代数据，数组、字符串、Map、etc
- for...of为es6的特性，弥补for...in的不足
- for...in获取键名，for...of获取键值

##### for...in缺点

- 数组的键名是数字，但是for...in循环是以字符串作为键名
- 会循环遍历对象的所有可枚举属性
- 某些情况下，for...in循环会乱序



##### for...of优点

- 没有for...in的缺点
- for...of内部调用的是数据结构的Symbol.iterator（迭代器）方法
- 不同于forEach方法，它可以与break、continue和return配合使用



##### Iterator（遍历器）

遍历器（Iterator）是一种接口，为各种不同的数据结构提供统一的访问机制

###### 作用

- 为各种数据结构，提供一个统一的、简便的访问接口
- 使得数据结构的成员能够按某种次序排列
- ES6 创造了一种新的遍历命令`for...of`循环，Iterator 接口主要供`for...of`消费

###### 遍历过程

- 创建一个指针对象，指向当前数据结构的起始位置。也就是说，遍历器对象本质上，就是一个指针对象
- 第一次调用指针对象的`next`方法，可以将指针指向数据结构的第一个成员
- 第二次调用指针对象的`next`方法，指针就指向数据结构的第二个成员
- 不断调用指针对象的`next`方法，直到它指向数据结构的结束位置
- 每一次调用`next`方法，都会返回一个包含`value`和`done`两个属性的对象
  - `value`属性是当前成员的值
  - `done`属性是一个布尔值，表示遍历是否结束

```javascript
let arr = ['a', 'b', 'c'];
// 迭代器
let iter = arr[Symbol.iterator]();

iter.next() // { value: 'a', done: false }
iter.next() // { value: 'b', done: false }
iter.next() // { value: 'c', done: false }
iter.next() // { value: undefined, done: true }

//{value: undefined, done: true}
[][Symbol.iterator]().next()
```

##### 对象

不支持for...of

对象的property至少有三个方面的因素：

- 来源：是仅own property还是包括原型链上的
- 类型：是仅string还是包括symbol
- 是仅可枚举（enumerable为true）还是包括不可枚举的

如果再考虑迭代key、value、[key, value] 这三种可能，就多达24种组合，到底哪一种适合作为默认迭代行为，较难取舍（不像数组，我们直觉上默认迭代就应该那样）

```javascript
let target = {
    edition: 6,
    committee: "TC39",
    standard: "ECMA-262"
};

target[Symbol("symbol")] = 'symbol'

// edition
// committee
// standard
// Symbol不会输出，需要通过Object.getOwnPropertySymbols()得到
for (let item in target) {
    console.log(item);
}

// TypeError: target is not iterable
for (let item of target) {
    console.log(item);
}
```

##### 字符串

扩展运算符其内部实现也是使用了同样的迭代协议

```javascript
// 字符串
let str = "hello";

//0 1 2 3 4
for (let s in str) {
    console.log(s);
}

// h e l l o
for (let s of str) {
    console.log(s);
}

// [ 'h', 'e', 'l', 'l', 'o' ]
console.log([...str]);
```



##### 数组

for...of循环，只返回具有数字索引的属性

```javascript
const arr = ['a', 'b', 'c', 'd'];
arr.foo = 'hello';
arr[10] = 'ten';

// (11) ["a", "b", "c", "d", empty × 6, "hello", foo: "hello"]
// foo不占size
console.log(arr);

// 0 string
// 1 string
// 2 string
// 3 string
// 10 string
// foo string
for (let a in arr) {
  console.log(a, typeof a);
}

// a b c d undefined...6次 ten
for (let a of arr) {
  console.log(a); 
}
```

##### Set、Map

不支持for...in

```javascript
let pets = new Set(["Cat", "Dog", "Hamster"]);

pets["species"] = "mammals";

for (let pet in pets) {
  console.log(pet); // "species"
}

for (let pet of pets) {
  console.log(pet); // "Cat", "Dog", "Hamster"
}

let map = new Map();
map.set("edition", 6);
map.set("committee", "TC39");

// 无输出，也不报错
for (let pair in map) {
    console.log(pair, 'for...in');
}

// [ 'edition', 6 ] for...of
// [ 'committee', 'TC39' ] for...of
for (let pair of map) {
    console.log(pair, 'for...of');
}
```

