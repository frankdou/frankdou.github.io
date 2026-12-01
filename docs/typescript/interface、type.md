#### 共同点

描述一个对象或者函数
```typescript
interface User {
    name: string
    age: number
}

interface SetUser {
    (name: string, age: number): void
}
```

```typescript
type User = {
  name: string
  age: number
};

type SetUser = (name: string, age: number): void;
```

#### 不同点

| 分类        | 特性                 | interface          | type                        |
| --------- | ------------------ | ------------------ | --------------------------- |
| **语法与定义** | 定义方式               | 只能表示对象类型（包括数组、函数等） | 能够表示非对象类型。比如联合类型、交叉类型等，范围更广 |
| **扩展机制**  | 声明合并               | 重名的声明，支持自动合并       | 重复定义会报错；只能使用&运算符手动扩展        |
| **功能支持**  | 联合类型（Union）        | 不支持：语法错误           | type A = string \| number   |
|           | 交叉类型（Intersection） | 需通过 extends 间接实现   | 使用&运算符实现                    |
|           | 元组（Tuple）          | 不支持                | type A = [string, number]   |
| **使用场景**  | 面向对象编程             | 更适用于定义类或模块的结构      | 可行，但语法不如 interface 直观       |
|           | 函数式编程              | 可行，但不如 type 灵活     | 更适合：支持复杂类型操作（如联合、交叉、映射）     |

ref:
https://wangdoc.com/typescript/interface#interface-%E4%B8%8E-type-%E7%9A%84%E5%BC%82%E5%90%8C