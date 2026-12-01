vis.js
https://github.com/visjs/vis-timeline

```js
import { Timeline } from "vis-timeline/peer"

const groups = new DataSet([
    { id: 0, content: "group1", value: 0 },
    { id: 1, content: "group2", value: 1 },
])

const items = new DataSet([
    {
        id: 0,
        group: 0,
        content: "1",
        start: "2014-01-02T00:00:00",
        end: "2014-01-02T03:00:00",
    },
    {
        id: 1,
        group: 1,
        content: "2",
        start: "2014-01-02T12:00:00",
        end: "2014-01-02T24:00:00",
    },
    {
        id: 2,
        group: 0,
        content: "3",
        start: "2014-01-02T00:00:00",
        end: "2014-01-02T03:00:00",
    },
])

const timeline = new Timeline(domElement)

timeline.setOptions({
	// 是否可以缩放
	zoomable: false,
	// 是否可横向拖拽
	moveable: false,
	// 默认开始时间
	start: xxx,
	// 默认结束时间
	end: xxx,
	// 横向坐标间隔配置
	timeAxis: {
		scale: "day",
		step: 1,
	},
	// 自定义tooltip
	tooltip: {
		template(orgin, parsed) { return '' }
	},
	// 隐藏目前时间
	showCurrentTime: false,
	// 隐藏日期
	showMajorLabels: false,
	// showMinorLabels: false,
	format: {
		// 自定义横向坐标label
		minorLabels:  () => {},
		majorLabels:  () => {},
	},
})

timeline.setData({
	groups: new DataSet(groups),
	items: new DataSet(items),
})
```



ref:
- react-google-charts
	- https://www.react-google-charts.com/examples/timeline
- apexcharts
	- https://apexcharts.com/react-chart-demos/timeline-charts/