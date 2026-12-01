### tsx
```sh
npm init -y
npm install -D typescript tsx @types/node
npx tsc --init
```

tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "noEmit": true,
	"allowImportingTsExtensions": true,
    "strict": true,
	"esModuleInterop": true,
	"skipLibCheck": true,
	"forceConsistentCasingInFileNames": true,
	"resolveJsonModule": true,
	"allowSyntheticDefaultImports": true,
	"outDir": "dist",
	"baseUrl": ".",
	"paths": {
		"@/*": ["src/*"]
	}
  },
  "include": ["src"]
}
```

package.json
```json
{
  ...
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "start": "tsx src/index.ts", // 生产环境可以不编译为js     
    "build": "tsc",
    "preview": "node dist/index.js"
  }
  ...
}
```


### tsdown
```sh
npm create tsdown@latest
```

tsdown.config.ts

单个
```ts
import { defineConfig } from 'tsdown'


export default defineConfig({
  entry: ['./src/index.ts'],
  outDir: 'dist',
})
```

多个
```ts
import { defineConfig } from 'tsdown'

export default defineConfig([
    {
        entry: './src/electron.ts',
        format: 'cjs',
        skipNodeModulesBundle: true,
        unbundle: true
    },
    {
        entry: './src/preload.ts',
        format: 'umd',
        skipNodeModulesBundle: true,
    },
])
```

package.json
```json
{
  ...
  "scripts": {
    "dev": "tsdown --watch src/index.ts",
    "build": "tsdown"
  }
  ...
}
```


 **库**（NPM 发布），推荐使用tsdown 
 **应用**（API/服务），推荐直接使用tsx运行