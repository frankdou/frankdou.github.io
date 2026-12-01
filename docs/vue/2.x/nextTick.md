- 数据的变化到DOM的重新渲染是一个异步过程

- 如果方法依赖数据修改后的DOM变化，就必须在 `nextTick` 后执行

```javascript
this.xxx = xxx;
this.$nextTick(() => {
  // 这获取变化后的DOM
})
```

  

