- 本质上是**键值对**的集合（Hash 结构），并且能够记住键的原始插入顺序

- 任何值(对象或者原始值) 都可以作为键或值

- Map的键实际上是跟内存地址绑定的，只要内存地址不一样，就视为两个键

- 如果键是一个简单类型的值（数字、字符串、布尔值），则只要两个值严格相等，Map 将其视为一个键

  ```javascript
  let map = new Map();
   
  let keyObj = {};
  let keyFunc = function() {};
  let keyString = 'string';
   
  // 添加键
  map.set(keyString, "和键'a string'关联的值");
  map.set(keyString, "x");
  map.set(keyObj, "和键keyObj关联的值");
  map.set(keyFunc, "和键keyFunc关联的值");
   
  map.size; // 3
   
  // 读取值
  console.log(map.get(keyString));    // x
  console.log(map.get(keyObj));       // "和键keyObj关联的值"
  console.log(map.get(keyFunc));      // "和键keyFunc关联的值"
   
  // x, 因为keyString === 'string'
  console.log(map.get('string'));   
  
  // undefined, 因为keyObj !== {}
  console.log(map.get({}));    
  
  // undefined, 因为keyFunc !== function () {}
  console.log(map.get(function() {}));
  ```
  ##### 将NaN作为Map的键（Map认为NaN等于自身，而精确相等运算符（===）认为NaN不等于自身）

  ```javascript
  let myMap = new Map();
  myMap.set(NaN, "not a number");
  myMap.set(NaN, "not a number11");
  
  console.log(myMap.get(NaN)); // "not a number11"
  console.log(myMap.get(Number("foo"))); // Number("foo") === NaN，"not a number11"
  
  // Map { NaN => 'not a number11' }
  console.log(myMap);
  ```

  ##### 遍历取值

  ```javascript
  let myMap = new Map();
  myMap.set(0, "zero");
  myMap.set(1, "one");
  
  // 0 = zero，1 = one
  for (let [key, value] of myMap) {
    console.log(key + " = " + value);
  }
  
  // 0,1
  for (let key of myMap.keys()) {
    console.log(key);
  }
  
  // zero, one
  for (let value of myMap.values()) {
    console.log(value);
  }
  
  // 0 = zero，1 = one
  for (let [key, value] of myMap.entries()) {
    console.log(key + " = " + value);
  }
  
  // 0 = zero，1 = one
  myMap.forEach(function(value, key) {
      console.log(key + " = " + value);
  })
  ```

  ##### 数组转换

  ```javascript
  let kvArray = [["key1", "value1"], ["key2", "value2"]];
  
  // 使用常规的Map构造函数可以将一个二维键值对数组转换成一个Map对象
  let myMap = new Map(kvArray);
  
  
  //Map(2) { 'key1' => 'value1', 'key2' => 'value2' }
  console.log(myMap);
  
  // 返回值为 "value2"
  console.log(myMap.get("key2")); 
  
  // 使用Array.from函数可以将一个Map对象转换成一个二维键值对数组
  // 输出和kvArray相同的数组
  console.log(Array.from(myMap)); 
  
  // 使用展开运算符
  // 输出和kvArray相同的数组
  console.log([...myMap]);
  ```
  
  ##### 复制
  
  ```javascript
  let original = new Map([
    [1, 'aaa']
  ]);
  
  let clone = new Map(original);
  
  clone.set(1,'bbb')
  
  console.log(original.get(1)); // aaa
  console.log(clone.get(1)); // bbb
  console.log(original === clone); // false
  ```
  
  ##### 合并
  
  ```javascript
  let first = new Map([
      [1, 'one'],
      [2, 'two'],
      [3, 'three'],
    ]);
  
    let second = new Map([
      [1, 'uno'],
      [2, 'dos']
    ]);
  
    // Map对象同数组进行合并时，如果有重复的键值，则后面的会覆盖前面的。
    let merged = new Map([...first, ...second, [1, 'eins']]);
  
    console.log(merged.get(1)); // eins
    console.log(merged.get(2)); // dos
    console.log(merged.get(3)); // three
  ```
  
  ##### 为Map设置对象属性也是可以的，但是它的行为会不符合预期
  
  ```javascript
  let wrongMap = new Map()
  wrongMap['bla'] = 'blaa'
  wrongMap['bla2'] = 'blaaa2'
  
  console.log(wrongMap)  // Map { bla: 'blaa', bla2: 'blaaa2' }
  
  wrongMap.has('bla')    // false
  wrongMap.delete('bla') // false
  console.log(wrongMap)  // Map { bla: 'blaa', bla2: 'blaaa2' }
  ```

##### Map vs Object
|          | map | object |
| :------: | :----------------------------------------------------------: | :------------------------------------------------: |
| 意外的键 |                     默认情况不包含任何键                     | Object原型链上的键名有可能和将要设置的键名产生冲突 |
| 键的类型 |   一个 Map的键可以是任意值，包括函数、对象或任意基本类型。   | 一个Object 的键必须是一个 String 或是Symbol      |
| 键的顺序 | Map 中的 key 是有序的。因此，当迭代的时候，一个 Map 对象以插入的顺序返回键值 | 无序                                               |
| Size     |         Map 的键值对个数可以轻易地通过size 属性获取          | Object 的键值对个数只能手动计算                    |
| 迭代     |           Map 是 iterable 的，所以可以直接被迭代           | 需要以某种方式获取它的键然后才能迭代               |
| 性能     |              在频繁增删键值对的场景下表现更好              ||

