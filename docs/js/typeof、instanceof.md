##### typeof
- 原始类型除了null（object），都可以正确判断
  - js初期为了性能考虑，使用低位存储变量的类型信息，000 开头代表是对象，null是全零，所以会错判为object
- 内置对象，除了函数`function`都会显示object

  ```javascript
  console.log(typeof []); // 'object'
  console.log(typeof {}); // 'object'
  ```

##### instanceof
- 通过原型链进行判断
- 原始类型无法判断

```javascript
var str = 1
console.log(str instanceof Number); // false
```

