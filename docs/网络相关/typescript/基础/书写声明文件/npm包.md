##### npm包的声明文件可能存在于两个地方

- package.json中有 types 字段，或者有一个 index.d.ts 声明文件（发包推荐方式）

- @types里（由于 npm 包的维护者没有提供声明文件，所以只能由其他人将声明文件发布到 @types 里了）

  ```sh
  npm install @types/xxx --save-dev
  ```

##### 假如以上两种方式都没有找到对应的声明文件，那么我们就需要自己为它写声明文件，声明文件存放的位置，一般有两种方案

- 创建一个 `node_modules/@types/模块名/index.d.ts` 文件，存放对应模块的声明文件

- 创建types 目录，配置tsconfig.json

  ```javascript
  /path/to/project
  ├── src
  |  └── index.ts
  ├── types
  |  └── 模块名
  |     └── index.d.ts
  └── tsconfig.json
  
  {
      "compilerOptions": {
          "module": "commonjs",
          "baseUrl": "./",
          "paths": {
              "*": ["types/*"]
          }
      }
  }
  ```

配置完毕，通过 `import` 导入模块的时候，会去 `types` 目录下寻找对应模块名的声明文件

##### 混用 declare 和 export

```typescript
//types/foo/index.d.ts

declare const name: string;
declare function getName(): string;
declare class Animal {
    constructor(name: string);
    sayHi(): string;
}
declare enum Directions {
    Up,
    Down,
    Left,
    Right
}
interface Options {
    data: any;
}

//一次性导出
export { name, getName, Animal, Directions, Options };
```

```typescript
//src/index.ts

import { name, getName, Animal, Directions, Options } from 'foo';

console.log(name);
let myName = getName();
let cat = new Animal('Tom');
let directions = [Directions.Up, Directions.Down, Directions.Left, Directions.Right];
let options: Options = {
    data: {
        name: 'foo'
    }
};
```

