###### any
最宽松的类型，表示“任意类型”。当一个值的类型是 any 时，TypeScript 不会对其进行类型检查，相当于禁用类型系统

```typescript
let value: any = 42;
value = "hello"; // 允许
value = { foo: "bar" }; // 允许
console.log(value.unknownProp); // 不会报错，但可能运行时出错
```
###### unknown
unknown 是一个类型安全的 any，表示“未知类型”。它比 any 更严格，适用于表示值的类型未知但仍需类型检查的场景

可以接受任何类型的赋值，但不能直接将 unknown 类型的值赋值给其他类型

不能直接访问 unknown 类型的属性或方法，必须先进行类型收窄

```ts
let value: unknown = 42;

value = "hello"; // 允许
// console.log(value.length); // 错误：不能直接访问 unknown 类型的属性
if (typeof value === "string") {
  console.log(value.length); // 安全：类型收窄后可访问
}
```
###### never
- 该类型为空，不包含任何值
- 使用场景，主要是在一些类型运算之中，保证类型运算的完整性
	- 通常出现在函数永不返回（如抛出错误或无限循环）或类型推断中不可能的情况
	- 不能将任何值（包括 any）赋值给 never 类型
	- 没有任何类型是 never 的子类型（除了 never 本身）

```ts
// 永不返回的函数
function throwError(message: string): never {
  throw new Error(message);
}

// 无限循环
function infiniteLoop(): never {
  while (true) {}
}
```


refs
https://wangdoc.com/typescript/any
