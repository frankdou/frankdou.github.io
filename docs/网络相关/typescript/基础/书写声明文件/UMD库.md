- 既可以通过`<script>`标签引入
- 又可以通过 import 导入的库

##### export as namespace

相比于npm包的类型声明文件，我们需要额外声明一个全局变量，为了实现这种方式，ts 提供了这个新语法

一般使用 `export as namespace` 时，都是先有了 npm 包的声明文件，再基于它添加一条 `export as namespace` 语句，即可将声明好的一个变量声明为全局变量

```typescript
// types/foo/index.d.ts

export as namespace foo;
export = foo;

declare function foo(): string;
declare namespace foo {
    const bar: number;
}
```

##### 直接扩展全局变量

```typescript
interface String {
    prependHello(): string;
}

'foo'.prependHello();
```

