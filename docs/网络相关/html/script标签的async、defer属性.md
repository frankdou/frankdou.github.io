##### 普通

```html
<script src="script.js"></script>
```

会阻塞渲染并停止HTML的解析

##### 异步下载

```html
<script async src="script.js"></script>
```
- 加载完成后立即执行，乱序

##### 延迟执行

```html
<script defer src="script.js"></script>
```
- html解析完成，DOMContentLoaded事件触发之前，按照加载顺序执行脚本

async、defer都使得script标签在下载时，不阻塞文档的加载渲染。