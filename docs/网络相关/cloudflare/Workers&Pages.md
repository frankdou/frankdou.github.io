静态资源  &  API代理
##### Wrangler deploy（手动）

wrangler.jsonc
```json
{
	...
	"assets": {
        "directory": "./dist/",
        "not_found_handling": "single-page-application",
        "run_worker_first": ["/api/*"]
    },
    "observability": {
		"enabled": true
	},
    "main": "worker/index.ts"
	...
}
```

worker/index.ts
```ts
const proxyDomain = "https://api.gateway.xxxx"

export default {
    async fetch(request) {
        const { pathname, search } = new URL(request.url)
			
		// 所有请求都会走这个逻辑，所以本地开发也不需要配置vite的proxy了
        if (pathname.startsWith("/api")) {
            const targetUrl = new URL(
                `${proxyDomain}${pathname}${search}`
            )

            const newRequest = new Request(targetUrl, {
                method: request.method,
                headers: request.headers,
                body: request.body,
            })

            try {
                const response = await fetch(newRequest)
                return response
            } catch (error) {
                return new Response("API Proxy Error", { status: 500 })
            }
        }

        return new Response(null, { status: 404 })
    },
} satisfies ExportedHandler<Env>;
```

vite.config.js
```js
import { cloudflare } from "@cloudflare/vite-plugin"

...
plugins: [
	react(),
	cloudflare(),
],
// 多页面处理
environments: {
    client: {
        build: {
            rollupOptions: {
                input: {
                    index: path.resolve(__dirname, "index.html"),
                    login: path.resolve(__dirname, "login.html"),
                },
            },
        },
    },
},
...
```


##### Cloudflare Pages Functions（自动）

functions
```
├── functions/
│   ├── api/[[path]].js      <-- 对应 /api/* 路由
│   └── others/[[path]].js  <-- 对应 /others/* 路由
```

`[[path]].js`
```js
// 代理域名，也可以配置到cloudflare的环境变量通过env动态获取
const TARGET_DOMAIN = 'https://api.external-service.com';

/**
 * Cloudflare Pages Function (Middleware)
 * @param {EventContext} context
 */
export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);

  // 1. 构建目标URL
  // 获取 Pages 域名后的路径部分，例如对于 /api/users/123，pathname 变为 /users/123
  // context.params.path 是一个数组，如 ['users', '123']
  const targetPath = context.params.path.join('/');
  
  // 拼接目标URL，保留查询参数
  const destinationURL = new URL(`${TARGET_DOMAIN}/${targetPath}${url.search}`);

  // 2. 创建新请求
  const newRequest = new Request(destinationURL, {
    method: request.method,
    headers: request.headers,
    body: request.body,
    redirect: 'follow', // 可选，处理上游的重定向
  });

  // 3. 转发请求并返回响应
  try {
    const response = await fetch(newRequest);

    // 可选：修改响应头（例如，移除可能导致问题的头或添加CORS头）
    // const newResponse = new Response(response.body, response);
    // newResponse.headers.set('Access-Control-Allow-Origin', '*'); 
    
    return response;
  } catch (error) {
    console.error("Proxy error:", error);
    return new Response('API Proxy Error', { status: 500 });
  }
}
```

refs
- https://developers.cloudflare.com/workers/static-assets/ 