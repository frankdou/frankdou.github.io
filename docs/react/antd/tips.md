modal全屏展示
```jsx
<Modal
    width="100vw"
    styles={{
        body: {
            height: "74vh",
        },
    }}
>
```

modal会默认缓存子组件，导致子组件无法触发unmounted事件（if判断也不起效），需要配置下面的属性，强制不缓存
```jsx
<Modal
	...
    destroyOnClose={true}
>
```

Popover存在上述类似问题
```jsx
<Popover
	...
	destroyTooltipOnHide={true}
/>
```

select
```jsx
<Select
	// 下拉选项宽度自适应(取消下拉菜单和选择器同宽)
	// 可以解决选项展示不全的问题
    popupMatchSelectWidth={false}
    // 过滤条件
    treeNodeFilterProp: "name",
    // 请求中 || 无匹配数据
    notFoundContent: loading ? (
		<Spin />
	) : (
		<Empty
			image={Empty.PRESENTED_IMAGE_SIMPLE}
			description={'无匹配数据'}
		/>
	),
>
```

tabs的activeKey，items里key，值必须都为string

图片默认预览
https://image-sepia.vercel.app/?path=/story/rc-image--controlled
```js
 <Image
	src={src}
	preview={{
		visible: true,
		onVisibleChange() {
			setvisible(false)
		},
	}}
/>
```