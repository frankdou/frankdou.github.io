
效果预览
https://mozilla.github.io/pdf.js/web/viewer.html

代码下载
https://github.com/mozilla/pdf.js/releases

pdf链接预览
```js
https://mozilla.github.io/pdf.js/web/viewer.html?file=xxxx.pdf
```

vite加载本地pdf.js
```js
import * as pdfJs from "pdfjs-dist"
import pdfJsWorker from "pdfjs-dist/build/pdf.worker?url"
pdfJs.GlobalWorkerOptions.workerSrc = pdfJsWorker
```

blob方式
```jsx
...
useEffect(() => {
	let blobUrl = null

	const createBlobUrl = async () => {
		try {
			const res = await fetch(xxxx);
			const arrayBuffer = await res.arrayBuffer();
			const blob = new Blob([arrayBuffer], {
				type: "application/pdf",
			});
			
			blobUrl = URL.createObjectURL(blob);

			// 业务逻辑
		} catch (error) {
			console.error('Error:', error);
		}
	};

	createBlobUrl();

	return () => {
		if (blobUrl) {
			URL.revokeObjectURL(blobUrl)
		}
	};
}, []);
...
```

注意事项
- 下载代码，为mjs的文件后缀，需要在nginx配置正确的返回头，或者mjs改为js
- 需要注意`/web/viewer.js`里`cMapUrl`的正确加载地址

refs:
https://github.com/mozilla/pdf.js
https://mozilla.github.io/pdf.js/examples/index.html#interactive-examples

