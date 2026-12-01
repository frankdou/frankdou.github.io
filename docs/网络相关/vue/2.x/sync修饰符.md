##### 单个属性


```vue
<text-document :title.sync="post.title" />

效果等同

<text-document
  :title="post.title"
  v-on:update:title="post.title = $event"
/>
```

##### 子组件动态添加属性至父组件

```vue
<text-document :post.sync="post" />

// 子组件
<input v-model="post.anotherAttr" />

//anotherAttr会动态添加至post
```

##### 对象类型

```javascript
post: {
  id: 1,
  title: 'My Journey with Vue'
}
```

```vue
<blog-post v-bind.sync="post" />

//效果等同

<blog-post
  :id="post.id"
  :title="post.title"
  v-on:update:id="post.id = $event"
  v-on:update:title="post.title = $event"
/>

//可以在子组件，查看父组件的绑定事件

created() {
	console.log(this.$listeners);
},
```