preload、prefetch，一般只能用于图片、字体、样式等静态资源的优化
##### preload
- 页面加载时立即请求资源，并在页面加载完成后立即执行
- 离开当前页面时会中断请求
```html
<link rel="preload" href="/assets/js/app.d7d08256.js" as="script">
```

##### prefetch
- 在页面加载完成后，浏览器空闲时，提前获取用户未来可能会访问的内容
- 离开当前页面时会中断请求
- 如果prefetch未下载完之前，有相同资源的引用请求，浏览器会再次发起请求，等于加载了两次
```html
<link rel="prefetch" href="/assets/js/10.64f90391.js">
```

##### dns-prefetch
dns预解析，预先获得域名所对应的IP
```html
<!--在head标签中，越早越好-->
<link rel="dns-prefetch" href="//example.com">
```

##### preconnect
预先建立与服务器的连接




