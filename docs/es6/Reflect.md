- Proxy结合Reflect使用可以确保正确的this指向
  - Proxy中set、get的第三个参数`receiver`可以表示代理对象本身，也还有可能表示继承于代理对象的对象
- Reflect.set不会因为报错而中断正常的代码逻辑执行

```javascript
const parent = {
  name: 'parent',
  get value() {
    return this.name;
  },
};

const handler = {
  get(target, key, receiver) {
    // receiver = obj
    return Reflect.get(target, key, receiver);
    // return Reflect.get(...arguments);
  },
};

const proxy = new Proxy(parent, handler);

const obj = {
  name: 'child',
};

// 设置obj继承与parent的代理对象proxy
Object.setPrototypeOf(obj, proxy);

console.log(obj.value); // child
```



Refs:

https://zh.javascript.info/proxy

https://mp.weixin.qq.com/s/A1uRq0XwhZPRIZetrEFM0g
