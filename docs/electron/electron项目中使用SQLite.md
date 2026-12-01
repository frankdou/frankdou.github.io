package.json
```json
{
    ...
    "scripts": {
		....
        "db:generate": "drizzle-kit generate",
        "db:migrate": "node src/db/migrate.js",
        "db:studio": "drizzle-kit studio"
    },
    "dependencies": {
	    ...
        "@libsql/client": "^0.17.2",
        "drizzle-kit": "^0.31.10",
        "drizzle-orm": "^0.45.2",
    },
    "build": {
        ...
        // 数据库迁移脚本放在应用目录下
        "extraResources": [
            {
                "from": "drizzle",
                "to": "drizzle"
            },
            {
                "from": ".env",
                "to": ".env"
            }
        ],
        ...
    }
}

```
drizzle.config.js
```js
export default {
  schema: './src/db/schema.js',
  out: './drizzle',
  dialect: 'sqlite',
  dbCredentials: {
    url: 'file:./dev.db',
  },
};
```

electron.js
```js
...
app.whenReady().then(async () => {
    // 等 Electron app ready 后启动本地服务端
    await import('./index.js');
});
...
```

index.js
```js
..
import { runMigrations } from './db/migrate.js';

// 服务启动前先执行数据库迁移：确保 Electron 用户本地的 db 结构总是最新
// 首次启动：自动创建空数据库，自动建表
await runMigrations();
...
```

db/migrate.js
```js
import { migrate } from 'drizzle-orm/libsql/migrator';
import { db } from './index.js';
import path from 'path';
import { pathToFileURL } from 'url';
import getResourcesPath from '../getResourcesPath.js';

// 服务端代码启动时调用 
export async function runMigrations() {
	// 默认迁移目录：
	// - 开发期：<cwd>/drizzle
	// - 打包后：<resourcesPath>/drizzle（需要在 electron-builder 的 extraResources 里把 drizzle 目录带上）
    const migrationsFolder = getResourcesPath('drizzle')
    await migrate(db, { migrationsFolder });
}

// 当执行db:migrate命令
const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectRun) {
    console.log('开始执行数据库迁移...');
    try {
        await runMigrations();
        console.log('数据库迁移执行成功！');
        process.exit(0);
    } catch (error) {
        console.error('数据库迁移失败：', error);
        process.exit(1);
    }
}

```


db/index.js
```js
import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import { pathToFileURL } from 'url';
import * as schema from './schema.js';
import getFilePath from '../getFilePath.js';

// 获取数据库的访问路径
const resolveDatabaseUrl = () => {
    const dbPath = getFilePath('dev.db');
    return pathToFileURL(dbPath).href;
};

// 如果 db 不存在，底层 SQLite 就会创建一个空文件
const client = createClient({ url: resolveDatabaseUrl() });

export const db = drizzle(client, { schema });

```