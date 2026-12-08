##### __dirname，__filename，process.cwd()的区别
- `__dirname`: 被执行文件所在的文件夹路径
- `__filename`: 被执行文件的全路径
- `process.cwd()`: 当前命令执行的路径

##### 获取文件列表
```javascript
const glob = require('glob');
console.log(glob.sync('./source/*'));

<!-- 不包含文件夹路径 -->
console.log(glob.sync('./source/*'), { nodir: true });
```

##### esmodue
```ts
dirname: import.meta.dirname
filename: import.meta.filename
```

##### esmodue获取package.json版本号
```ts
import { readFileSync } from 'node:fs';

// import.meta.url
// file:///Users/admin/Workspace/vite.config.js

// 获取 package.json 的完整 URL 路径
const pkgUrl = new URL('./package.json', import.meta.url);

// 读取文件内容
const pkg = JSON.parse(readFileSync(pkgUrl, 'utf-8'));

console.log(pkg.version);
```
