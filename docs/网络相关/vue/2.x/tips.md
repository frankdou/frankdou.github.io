##### inheritAttrs（默认true）

- 问题：父组件传来，但是未在props定义的属性，会显式的附加在dom节点上
- 设置inheritAttrs:false，这些默认行为将会被去掉

##### $attrs

- 父组件传的属性，未在子组件props定义，会归至$attrs
- 可通v-bind='$attrs'传至下级组件

##### $listeners

- **子组件**可以通过`v-on="$listeners"`，在不写`$emit`的状况下，转发**孙组件**的所有事件至**父组件**
- 主要应用场景
  - 对ui组件的二次封装
- 查看$listeners

```vue
created() {
   console.info(this.$attrs, this.$listeners)
}
```

##### 动态组件

```vue
字符串方式
<component is='xxxx' />

data变量方式
<component :is='componentName' />
```

ref：https://cn.vuejs.org/v2/guide/components-dynamic-async.html

##### 异步组件

```vue
components: {
	'rules': () => import('./Components/rules')
},
```

ref:https://cn.vuejs.org/v2/guide/components-dynamic-async.html

##### 阻止回车提交表单刷新的行为

```
@submit.prevent.native
```

##### 模板循环，临时变量添加
```vue
<template v-for="( item, idx, setting = item[settings?.key] ) in items">
... {{ setting }} ...
</template>

或

<div v-for="( item, idx) in items" :set='setting = item[settings?.key]'>
... {{ setting }} ...
</div>
```

##### css深度选择器
scope的关系，第三方组件，子元素样式无法修改
```vue
<-- SomeComp.vue -->
<template>
	<div id="someComp">
		<p>Some component</p>
	</div>
</template>

<-- App.vue -->
<template>
	<div id="app">
		<p>App vue</p>
		<SomeComp />
	</div>
</template>

<style scoped>
p {
	color: red;
}
</style>


// Vue Loader编译后
<div data-v-7ba5bd90 id="app">
	<p data-v-7ba5bd90>App vue</p>
	<div data-v-7ba5bd90 id="someComp">
		<p>some component</p>
	</div>
</div>
<style>
p[data-v-7ba5bd90] {
	color: red;
}
</style>
```
解决办法
```vue
使用>>>或/deep/
<style scoped> 
#someComp >>> p {
	color: red; 
} 

/deep/ p {   
	color: red; 
} 
</style>

vue3使用:deep(选择器类名)
<style lang="less" scoped> 
:deep(.el-vl__wrapper){
	height: 100%;
}
</style>

// 编译后
#someComp[data-v-7ba5bd90] p {     
	color: red; 
}
```

##### 获取html片段
```jsx
const vm = new Vue({
	components: {
		xxxComponent,
	},
	data: {
		value: 123213
	},
	render: function () {
		return (
			<xxxComponent value={this.value} />
		)
	}
}).$mount(document.createElement('div'));

vm.$el ===> dom
vm.$el.outerHTML ===> html
```

refs:
- https://medium.com/@debbyji/deep-%E6%98%AF%E4%BB%80%E9%BA%BC-%E8%81%8A%E8%81%8A-vue-%E8%A3%A1%E7%9A%84-scoped-css-d1877f902845