通常用来扩展template的js能力
- wxml支持的js语法非常有限

wxs文件可以被其他的wxs文件或WXML 中的`<wxs>`标签引用

##### module对象

每个 wxs 模块均有一个内置的 module 对象

```js
//test.wxs
var foo = "aaa";
var bar = function (d) {
  return d;
}
module.exports = {
  FOO: foo,
  bar: bar,
};
module.exports.msg = "some msg";

//index.wxml
<wxs src="./test.wxs" module="test" />
<view> {{test.msg}} </view>
<view> {{test.bar(test.FOO)}} </view>

//输出
some msg
aaa
```

##### require函数

在wxs模块中引用其他 wxs 文件模块，可以使用 require 函数

```javascript
// other.wxs
var test = require("./test.wxs");

console.log(test.FOO);
console.log(test.bar("another.wxs"));
console.log(test.msg);

// index.wxml
<wxs src="./other.wxs" module="other" />

aaa
another.wxs
some msg
```

##### Tips

###### 时间处理

```
//不支持new Date
var date = getDate(时间戳)
return date.toLocaleDateString()
```

###### module 属性

- 在单个 wxml 文件内，建议其值唯一
- 有重复模块名则按照先后顺序覆盖（后者覆盖前者）

###### src 属性


- wxs 模块均为单例，wxs 模块在第一次被引用时，会自动初始化为单例对象
- 多个页面，多个地方，多次引用，使用的都是同一个 wxs 模块对象

###### 其他注意事项

- `<wxs>` 模块只能在定义模块的 WXML 文件中被访问到

- 使用 `<include>` 或 `<import>` 时，`<wxs>` 模块不会被引入到对应的 WXML 文件中

- `<template>` 标签中，只能使用定义该 `<template>` 的 WXML 文件中定义的 `<wxs>` 模块
