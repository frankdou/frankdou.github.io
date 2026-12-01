浏览器方式
```js
// 自动提取播放列表所有视频标题和链接，并输出为 JSON 数组格式
const videos = Array.from(document.querySelectorAll('a#video-title'))
    .map(link => ({
        title: link.title.trim() || link.textContent.trim(),  // 优先使用 title 属性，备选文本内容
        url: link.href.split('&list=')[0].split('&index=')[0]   // 清理多余参数，保留干净的视频链接
    }))
    .filter(video => video.title && video.url);  // 过滤掉空项

// 输出到控制台（漂亮的 JSON 格式）
console.log(JSON.stringify(videos, null, 4));

// 同时复制到剪贴板（方便直接粘贴到文件或代码中使用）
copy(JSON.stringify(videos, null, 4));

alert(`提取完成！共 ${videos.length} 个视频，已复制 JSON 到剪贴板！`);
```

yt-dlp方式
```sh
yt-dlp --flat-playlist --print "%(title)j" "播放列表URL" | jq -s . > playlist.json
```