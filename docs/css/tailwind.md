子选择器
```css
[&>*]:w-full
[&>*[data='id']]:p-4
```

动态className，css样式不展示
```js
// 推荐以下明确的class名，以便Tailwind Scanner可以检索，从而打包进样式包
const bgColor = isRed ? 'bg-red-500' : 'bg-blue-500';

// tailwind.config.js safelist明确添加需要打包进的class
module.exports = {
  // ... other configs
  safelist: [
    'bg-red-500',
    'bg-blue-500',
    'bg-green-500',
    {
      // You can also use regular expressions for patterns
      pattern: /p-(2|4|6)/, // Safelists p-2, p-4, and p-6
      variants: ['sm', 'lg'], // Also safelists sm:p-2, sm:p-4, etc.
    },
  ],
  // ...
}

// v4版本在css样式添加
@source inline("border-{gray,orange}-100");
@source inline("bg-{red,yellow}-{100,200}");
@source inline("grid-cols-{1..12}");
```

group-hover语法糖
```html
<div class="group">
  <span class="group-hover:text-red-500">
    当鼠标悬停在父元素上时，我将变成红色。
  </span>
</div>
```
