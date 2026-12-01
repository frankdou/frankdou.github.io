默认路由
```js
import { createBrowserRouter, redirect } from "react-router-dom"

 // 默认路由
export default createBrowserRouter([
	...
	{
		index: true,
		loader() {
			return redirect("/default-path")
		}
	},
	...
])
```

query获取、设置
```js
import { useSearchParams } from "react-router-dom"
const [searchParams, setSearchParams] = useSearchParams()

// 获取query
searchParams.get('key')

//设置query
setSearchParams({
	key,
})
```

全局错误处理
router
```js
createBrowserRouter([
    {
	    ...
        path: "/",
        errorElement: <自定义组件 />,
        ...
	},
])
```
自定义组件
```js
import { useRouteError } from "react-router-dom"
export default (props) => {
	...
	const error = useRouteError()
	...
}
```