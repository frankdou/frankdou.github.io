vscode插件code runner不能执行ts临时文件
```ts
npm install -g tsx

{
    "code-runner.executorMap": {
        // ... keep other languages as they are
        "typescript": "tsx",
        // If you also want to run temporary .tsx files
        "typescriptreact": "tsx"
    }
}
```

Record`<Keys, Type>`构造一个对象类型
```ts
type CatName = "miffy" | "boris" | "mordred";

interface CatInfo {
  age: number;
  breed: string;
}

const cats: Record<CatName,  CatInfo> = {
  miffy: { age: 10,  breed: "Persian" }, 
  boris: { age: 5,  breed: "Maine Coon" }, 
  mordred: { age: 16,  breed: "British Shorthair" }, 
}
```

类型缩小是指在程序运行过程中，通过条件判断、类型检查或其他逻辑，将变量的类型从一个宽泛的类型（如联合类型 string | number）缩小到更具体的类型（如 string 或 number）。TypeScript 会根据代码中的逻辑自动推断变量的类型，从而提供更强的类型安全和更好的代码提示。
```ts
function printValue(value: string | number) {
  if (typeof value === 'string') {
    // 在此分支中，value 被缩小为 string 类型
    console.log(value.toUpperCase());
  } else {
    // 在此分支中，value 被缩小为 number 类型
    console.log(value.toFixed(2));
  }
}
```

Partial 是 TypeScript 中一个简单但强大的工具类型，用于将类型 T 的所有属性变为可选
```ts
interface User {
  name: string;
  age: number;
  email: string;
}

function updateUser(user: User, updates: Partial<User>) {
  return { ...user, ...updates };
}

const user: User = { name: "Bob", age: 30, email: "bob@example.com" };
const result = updateUser(user, { age: 31 });
console.log(result); // { name: "Bob", age: 31, email: "bob@example.com" }
```


react ref
```ts
interface CounterRef {
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  getValue: () => number;
}

interface CounterProps {
  ref?: React.Ref<CounterRef>
  //ref: React.Ref<HTMLDivElement>
}
```

类型复用
```ts
interface HasName {
  name: string;
}

interface HasAge {
  age: number;
}

interface Events {
    onAction: ((callback: () => void) => void) | undefined
}

// Intersection Type: Requires both 'name' AND 'age'
type Person = HasName & HasAge & Events

const user: Person = {
  name: "Alice",
  age: 30,
  // An object must satisfy *both* interfaces
}
```

非空断言操作符
```ts
dbCredentials: {
  url: process.env.DATABASE_URL!, // 告诉编译器，确保有值
}
```