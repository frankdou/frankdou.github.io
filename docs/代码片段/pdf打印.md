```js
import { useReactToPrint } from "react-to-print"

const onPrint = useReactToPrint({
	pageStyle: `
		@page {
			size: auto;
			margin: 0mm 15mm; // 避免默认页眉页脚样式
			padding: 15mm; // 页面空间样式
		}
		@media print {
			body {
				line-height: 1.75;
				font-family: sans-serif;
				font-size: 10.5pt;
			}
		}
	`,
	contentRef,
	documentTitle: 'xxxx',
})
```