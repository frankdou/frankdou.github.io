##### 使用 CancelToken(0.22.0版本开始弃用)
- 此 API 从 `v0.22.0` 开始已被弃用，不应在新项目中使用
- Axios 的 cancel token API 是基于被撤销 [cancelable promises proposal](https://github.com/tc39/proposal-cancelable-promises)
```js
const source = axios.CancelToken.source();

axios.get('/api/data', {
  cancelToken: source.token
}).then((response) => {
  console.log(response.data);
}).catch((error) => {
  if (axios.isCancel(error)) {
    console.log('Request canceled', error.message);
  } else {
    console.log('Error', error.message);
  }
});

setTimeout(() => {
  source.cancel('Canceled by the user');
}, 2000);
```
##### 使用 AbortController
从 `v0.22.0` 开始，Axios 支持以 fetch API 方式—— [`AbortController`](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) 取消请求
```js
const controller = new AbortController();

axios.get('/api/data', {
  signal: controller.signal
}).then((response) => {
  console.log(response.data);
}).catch((error) => {
  if (axios.isCancel(error)) {
    console.log('Request canceled', error.message);
  } else {
    console.log('Error', error.message);
  }
});

setTimeout(() => {
  controller.abort();
}, 2000);
```

refs:
- https://axios-http.com/zh/docs/cancellation
- https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController
- https://www.zhangxinxu.com/wordpress/2023/01/fetch-abortcontroller-abort-fetch-axios/