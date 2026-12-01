##### 不同模式，不同配置
https://vitejs.dev/config/#conditional-config
```js
export default defineConfig(({ command, mode, ssrBuild }) => {
  if (command === 'serve') {
    return {
      // dev specific config
    }
  } else {
    // command === 'build'
    return {
      // build specific config
    }
  }
})
```
##### lib打包
```js
import { resolve } from 'path'
import { defineConfig } from "vite";

export default defineConfig({
    build: {
        lib: {
            // Could also be a dictionary or array of multiple entry points
            entry: resolve(__dirname, "src/index.js"),
            formats: ['umd'],
            name: "xxxx",
        },
        rollupOptions: {
            output: {
	            //导出文件名
                entryFileNames: 'xxx.js'
            }
        }
    },
});
```

页面inject
```js
const injectPlugin = (opts = {}) => ({
    name: "html-transform",
    transformIndexHtml: (html) => {
        const content = `
	        <script src="xxxx"></script>
        `

        const tmp = html.replace(/<\/title>/, `</title>${content}`)

        return tmp
    },
})


...
plugins: [
	react(),
	injectPlugin({
		...opts,
	}),
]
...
```

externals
```js
...
build: {
	rollupOptions: {
		external: ["react", "react-dom", ...],
		plugins: [
			externalGlobals({
				react: "React",
				"react-dom": "ReactDOM",
				...
			}),
		],
	}
}
...
```

env配置目录设置
```js
envDir: "../anyfolder"
```