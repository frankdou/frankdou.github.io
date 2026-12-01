useRequest，修改返回数据
```js
...
onSuccess(res) {
	...
	mutate(xxx)
},
...
```

默认请求，query参数传递方式
```js
const { data, loading } = useRequest(xxxxx, {
	defaultParams: [
		{
			params: {
				...
			}
		}
	],
})
```

依赖刷新
```js
const { data, run, loading } = useRequest(xxxxx, {
	refreshDeps: [...],
	refreshDepsAction() {
		run({
			params: {
				....
			},
		})
	},
})
```

当条件匹配再进行请求
```js
const { data, loading } = useRequest(xxxxx, {
	ready: xxx === true,
	defaultParams: [
		{
			params: {
				...
			}
		}
	],
})
```

获取之前请求参数
```js
const { params } = useRequest(xxxxx, {
	...
})

console.log(params?.[0])
```