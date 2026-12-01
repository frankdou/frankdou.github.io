###### 基础概念
- nodes
	- 节点信息
	- 可以存数据、方法在node的data属性里
- edges
	- 节点之间的关联关系
	- source
		- 上游节点id
	- target
		- 下游节点id

###### 自定义组件
定义nodeTypes、edgeTypes，传递给reactflow实例，`需要在函数外层`
```js
const edgeTypes = {
    自定义连线组件,
}

const nodeTypes = {
    自定义节点组件,
}
```
nodes、edges都有type属性，可以用来指定用什么组件进行渲染
```js
nodes = [
	{
		id: 1,
		data: { label: '节点1' },
		type: "自定义组件",
	},
	{
		id: 2,
		data: { label: '节点2' },
		type: "自定义组件",
	},
]
edges = [
	{
		id: xxx,
		source: 1,
		target: 2,
		type: "自定义连线",
		data: { ... },
	},
],
```
使用实例
```jsx
 <ReactFlow
	fitView
	nodesDraggable={false}
	proOptions={{
		hideAttribution: true,
	}}
	nodes={nodes}
	edges={edges}
	// 自定义连线组件
	edgeTypes={edgeTypes}
	// 自定义节点组件
	nodeTypes={nodeTypes}
>
	<MiniMap />
	<Controls />
	<Background />
</ReactFlow>
```
###### 更新数据
```jsx
const { 
	// 更新连线数据
	setEdges, 
	// 更新节点数据
	setNodes, 
	// 更新视角数据
	setViewport, 
} = useReactFlow()
```