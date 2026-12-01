##### 多slot

```jsx
Component({
  options: {
    multipleSlots: true // 在组件定义时的选项中启用多slot支持
  },
})

<view class="wrapper">
  <slot name="before"></slot>
  <view>这里是组件的内部细节</view>
  <slot name="after"></slot>
</view>

  
<view>
  <component-tag-name>
    <!-- 这部分内容将被放置在组件 <slot name="before"> 的位置上 -->
    <view slot="before">这里是插入到组件slot name="before"中的内容</view>
    <!-- 这部分内容将被放置在组件 <slot name="after"> 的位置上 -->
    <view slot="after">这里是插入到组件slot name="after"中的内容</view>
  </component-tag-name>
</view>
```


ref: https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/wxml-wxss.html

