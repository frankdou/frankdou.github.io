一种基本数据类型

##### 每个从Symbol()返回的symbol值都是唯一的

```javascript
console.log(Symbol("a") === Symbol("a")) //false

var obj = {};
let symbol = Symbol("symbol")

obj[symbol] = "symbol";
obj[Symbol("symbol")] = 'symbol';
obj["c"] = "c";
obj.d = "d";

console.log(obj);
// {
//     c: 'c',
//     d: 'd',
//     [Symbol(symbol)]: 'symbol',
//     [Symbol(symbol)]: 'symbol'
//   }
console.log(obj[symbol]); // symbol
console.log(obj[Symbol("symbol")]); // undefined
```

##### for...in迭代中，不会输出。可以通过Object.getOwnPropertySymbols() 得到

```javascript
var obj = {};

obj[Symbol("a")] = "a";
obj[Symbol.for("b")] = "b";
obj["c"] = "c";
obj.d = "d";

for (var i in obj) {
   console.log(i); // logs "c" and "d"
}
```

##### JSON.stringify() 时，以 symbol 值作为键的属性会被完全忽略

```javascript
JSON.stringify({[Symbol("foo")]: "foo"});                 
// '{}'
```

