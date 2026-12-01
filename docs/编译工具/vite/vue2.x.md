```js
import path from "path";
import { defineConfig } from "vite";
// vue2.x
import vue from "@vitejs/plugin-vue2";
// jsx支持
import vueJsx from '@vitejs/plugin-vue2-jsx'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [vue(), vueJsx()],
    resolve: {
        extensions: [".js", ".vue", ".jsx", "tsx", ".json"],
        alias: {
            vue: "vue/dist/vue.min.js",
            "~": path.resolve(__dirname, "src"),
        },
    },
    server: {
        proxy: {
            "^/xxx/.*": {
                target: "xxx",
            },
        },
    },
});
```

jsconfig.json
```js
{
    "compilerOptions": {
        "baseUrl": "./",
        "paths": {
            "~/*": ["src/*"]
        }
    }
}
```