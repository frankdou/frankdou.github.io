类似vue中的mixins，用于复用公共逻辑、属性

##### 每个页面、组件都可以引用多个 behavior ，behavior 也可以引用其它 behavior

```javascript
import a from '../behaviors/a'
import b from '../behaviors/b'

//页面
Page({
  behaviors: [a,b],
})

//组件
Component({
  behaviors: [a,b],
})
```

##### 可绑定的页面生命周期

```javascript
export default Behavior({
  pageLifetimes: {
      show: function() {
        // 页面被展示
      },
      hide: function() {
        // 页面被隐藏
      },
      resize: function(size) {
        // 页面尺寸变化
      }
  }
}
```

##### 可绑定的组件生命周期

```javascript
export default Behavior({
  lifetimes: {
    created、
    attached、
    ready、
    moved、
    detached    
  }
}
```

Refs:

https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/behaviors.html

https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/lifetimes.html#%E5%AE%9A%E4%B9%89%E7%94%9F%E5%91%BD%E5%91%A8%E6%9C%9F%E6%96%B9%E6%B3%95

