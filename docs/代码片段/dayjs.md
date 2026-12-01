import插件
```js
import relativeTime from 'dayjs/plugin/relativeTime'
import duration from 'dayjs/plugin/duration'
...

dayjs.extend(relativeTime)
dayjs.extend(duration)
```

加载语言包，设置默认语言为浏览器
```js
import zh from "antd/locale/zh_CN"
import en from "antd/locale/en"

dayjs.locale(navigator.language)
```

时长转换为可阅读模式
```js
const tmp = dayjs(value, "HH:mm")
const hour = tmp.hour()
const minute = tmp.minute()

dayjs.duration(hour, "hours").humanize()
dayjs.duration(minute, "minutes").humanize()
```

humanize向上取整问题处理
比如45分钟及以上，会输出1小时
https://day.js.org/docs/en/customization/relative-time#relative-time-thresholds-and-rounding
```js
dayjs.extend(relativeTime, {
    thresholds: [
        { l: "s", r: 1 },
        { l: "m", r: 1 },
        { l: "mm", r: 59, d: "minute" },
        { l: "h", r: 1 },
        { l: "hh", r: 23, d: "hour" },
        { l: "d", r: 1 },
        { l: "dd", r: 29, d: "day" },
        { l: "M", r: 1 },
        { l: "MM", r: 11, d: "month" },
        { l: "y", r: 1 },
        { l: "yy", d: "year" },
    ],
})
```
