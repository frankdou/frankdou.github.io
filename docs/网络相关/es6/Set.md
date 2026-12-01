Set对象是值的集合，可以按照插入的顺序迭代它的元素，成员的值都是唯一的

```javascript
let mySet = new Set();

mySet.add(1); // Set [ 1 ]
mySet.add(5); // Set [ 1, 5 ]
mySet.add("some text"); // Set [ 1, 5, "some text" ]

let o = {a: 1, b: 2}; 
mySet.add(o);  // Set { 1, 5, 'some text', { a: 1, b: 2 } }
mySet.add(o);  // 是同个指向，所以不会被添加， Set(4) { 1, 5, 'some text', { a: 1, b: 2 } }
mySet.add({a: 1, b: 2}); 
// 不是同个指向，所以会被添加
// Set { 1, 5, 'some text', { a: 1, b: 2 }, { a: 1, b: 2 } }

console.log(mySet.has(1)); // true
console.log(mySet.has(3)); // false
console.log(mySet.has(5)); // true
console.log(mySet.has("Some Text".toLowerCase())); // true
console.log(mySet.has(o)); // true
console.log(mySet.has({a: 1, b: 2})); // false
console.log(mySet.size); // 5

mySet.delete(5);  // true,  从set中移除5
mySet.has(5);     // false, 5已经被移除
mySet.size; // 4, 刚刚移除一个值
```

```javascript
for (let item of mySet) console.log(item);
for (let item of mySet.keys()) console.log(item);
for (let item of mySet.values()) console.log(item);

// 按顺序输出：1, "some text", {"a": 1, "b": 2}, {"a": 1, "b": 2}

console.log(mySet.entries());
// [Set Entries] {
//     [ 1, 1 ],
//     [ 5, 5 ],
//     [ 'some text', 'some text' ],
//     [ { a: 1, b: 2 }, { a: 1, b: 2 } ],
//     [ { a: 1, b: 2 }, { a: 1, b: 2 } ]
//   }
```

##### 转换Set为Array

```javascript
// [1, "some text", {"a": 1, "b": 2}, {"a": 1, "b": 2}]
Array.from(mySet); 
```

##### 将Array转换为Set

```javascript
new Set(["value1", "value2", "value3"])
// Set(3) {"value1", "value2", "value3"}
```

##### 求交集

```javascript
new Set([...set1].filter(x => set2.has(x)));
```

##### 求差集

```javascript
new Set([...set1].filter(x => !set2.has(x)))
```

##### string

```javascript
console.log(new Set('India'));
// Set { 'I', 'n', 'd', 'i', 'a' }
```

##### Set认为NaN等于自身，而精确相等运算符（===）认为NaN不等于自身

```javascript
let set = new Set();
let a = NaN;
let b = NaN;
set.add(a);
set.add(b);

// Set { NaN }
// true
// true
console.log(set);
console.log(set.has(a));
console.log(set.has(b));
```

