JS中并不存在类，**class** 只是语法糖，本质还是函数

```javascript
class Person {}
Person instanceof Function // true
```

##### 基本类

```javascript
class Animal {
    constructor(name) {
        this.name = name;
    }
    sayHi() {
        return `My name is ${this.name}`;
    }
}

let a = new Animal('Jack');
console.log(a.sayHi()); // My name is Jack
```

##### 继承

```javascript
class Cat extends Animal {
  constructor(name) {
    super(name); // 调用父类的构造函数
  }
  sayHi() {
    return 'Meow, ' + super.sayHi(); // 调用父类的方法
  }
}

let c = new Cat('Tom'); // Tom
console.log(c.sayHi()); // Meow, My name is Tom
```

##### 存取器（getter & setter）

```javascript
class Animal {
    constructor(name) {
        this.name = name;
    }
    get name() {
        return 'Jack';
    }
    set name(value) {
        console.log('setter: ' + value);
    }
}

let a = new Animal('Kitty'); // setter: Kitty
console.log(a.name); // Jack
a.name = 'Tom'; // setter: Tom
console.log(a.name); // Jack
```

##### 静态方法（static）只能被类调用

```javascript
class Animal {
    static isAnimal(a) {
        return a instanceof Animal;
    }
}

let a = new Animal('Jack');
Animal.isAnimal(a); // true
// a.isAnimal(a); // TypeError: a.isAnimal is not a function
```

#### ES7

##### 实例属性

ES6 中实例的属性只能通过构造函数中的this.xx来定义，ES7 提案中可以直接在类里面定义

```javascript
class Animal {
  name = 'Jack';
  constructor() {
    // ...
  }
}

let a = new Animal();
console.log(a.name); // Jack
```

##### 静态属性

ES7 提案中，可以使用 static 定义一个静态属性

```javascript
class Animal {
    static num = 42;

    constructor() {
        // ...
    }
}
console.log(Animal.num); // 42
```

