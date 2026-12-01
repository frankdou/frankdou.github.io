Proxy对象用于创建一个对象的代理，从而实现基本操作的拦截和自定义（如属性查找、赋值、枚举、函数调用等）

##### 基本语法
```js
const p = new Proxy(target, handler)
```

##### 对象代理
```javascript
let target = {};
let p = new Proxy(target, {});

p.a = 37

console.log(p, 'xxx', target); // { a: 37 } xxx { a: 37 }
```

##### 校验
```javascript
let validator = {
    set: function (obj, prop, value) {
        if (prop === 'age') {
            if (!Number.isInteger(value)) {
                throw new TypeError('The age is not an integer');
            }
            if (value > 200) {
                throw new RangeError('The age seems invalid');
            }
        }

        // The default behavior to store the value
        obj[prop] = value;

        // 表示成功
        return true;
    }
};

let person = new Proxy({}, validator);

person.age = 100;

console.log(person.age);
// 100

person.age = 'young';
// 抛出异常: Uncaught TypeError: The age is not an integer

person.age = 300;
// 抛出异常: Uncaught RangeError: The age seems invalid
```

##### Vue3
- get收集依赖，set派发更新
- 简化数据响应式
	- Vue2 中使用 Object.defineProperty() 来实现数据响应式,这需要遍历每个属性进行定义,代理每个属性的 getter 和 setter
	- Proxy可以直接代理整个对象,更加简洁高效
- 支持数组响应式
	- Vue2 中,不能原生监听数组变动,需要使用 [].splice() 等方法来触发更新
	- Proxy 支持对数组的监听,可以直接监听数组变化
- Proxy可以代理任何数据结构，Vue3 中可以更广泛的支持各种数据类型
