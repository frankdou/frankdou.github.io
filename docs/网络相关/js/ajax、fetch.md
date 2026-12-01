##### ajax

- XMLHttpRequest
- 属性设置
  - responseType
  - timeout
- 事件绑定
  - open(method, url，*async)
    - async为可选参数，默认为true
    - 如果值为`false`，`send()`方法直到收到答复前不会返回，会导致屏幕上出现“冻结”和无响应的用户体验
    - 页面卸载时，可以设置为true，延迟页面的卸载，进行日志提交
  - send
  - loadstart
  - load
  - progress
  - error
  - abort
  - ontimeout
  - loadend：可以侦测到所有的三种加载结束条件（abort、load，或 error）
  - onreadystatechange：请求被取消时，其对应的readystatechange 事件不会被触发
    - readyState === 4  请求成功
    - request.status === 200  服务无异常
    - 通过responseText拿到响应的文本，二进制是response，需要手动解析响应内容
- abort方法用于终止请求
- 上传相关事件在 `XMLHttpRequest.upload` 对象上被触发
```js
var xhr = new XMLHttpRequest(); // 创建异步对象
xhr.onreadystatechange = function(){
	if(xhr.readyState == 4 && xhr.status == 200){ // 请求成功并响应状态码为 200
		console.log(xhr.responseText) // 更新页面内容
	} else if(xhr.readyState == 4 && xhr.status != 200) {
		console.log(xhr.statusText) // 异常处理
	}
}
xhr.open("GET", "data.txt", true) // 配置请求信息
xhr.send() // 发送请求
```

##### fetch

- 参数
  - 要获取的资源地址
  - 配置项对象
- 优点
  - 语法简洁，更加语义化
  - 基于标准 Promise设计，支持 async/await
  - Fetch 提供了对 [Request](https://developer.mozilla.org/zh-CN/docs/Web/API/Request) 和 [Response](https://developer.mozilla.org/zh-CN/docs/Web/API/Response) （以及其他与网络请求有关的）对象的通用定义，使之可以被应用到更多的场景中
- 缺点
  - ie不支持，为了兼容性需要进行 polyfill 处理
  - 不能取消请求（实验性支持中）
  - 默认不携带Cookie，需要手动设置
  - 原生不支持请求进度的监测

refs:
https://developer.mozilla.org/zh-CN/docs/Web/API/XMLHttpRequest/Sending_and_Receiving_Binary_Data