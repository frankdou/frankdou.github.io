##### 抠图

原理：像素点替换

ref: https://developer.mozilla.org/zh-CN/docs/Web/API/Canvas_API/Tutorial/Pixel_manipulation_with_canvas

```ts
// 获取像素点
const pixels = context.getImageData(0, 0, width, height)
// 像素替换
export const pixelProcessing = (pixels, color) =>
  new Promise((resolve, reject) => {
    try {
      const [r, g, b, a] = color.match(/\d+/g)
      const totalLength = pixels.length

      for (let idx = 0; idx < totalLength; idx += 4) {
        // 当前像素点的alpha通道
        const lastIdx = idx + 3

        // 不显示的颜色，不进行处理
        if (pixels[lastIdx] !== 0) {
          const cur = pixels.slice(idx, idx + 4).toString()
          const next = pixels.slice(idx + 4, idx + 8).toString()
          const nexts = pixels.slice(idx + 8, idx + 12).toString()

          if (cur === next && cur === nexts) {
            // 去除白色
            if (cur === "255,255,255,255") {
              pixels[idx + 3] = 0
            } else {
              pixels[idx + 0] = r
              pixels[idx + 1] = g
              pixels[idx + 2] = b
              pixels[idx + 3] = a
            }
          } else {
            // 删除不连贯的杂色
            pixels[idx + 3] = 0
          }
        }

        // 最后一个像素处理完毕
        if (lastIdx === totalLength - 1) {
          resolve(true)
        }
      }
    } catch (error) {
      reject(error)
    }
  })
```

##### 创建图片

canvas.toDataURL()

