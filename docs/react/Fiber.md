React Fiber是渲染引擎的重写，旨在提高React应用程序的性能和体验。

在之前的版本中，React使用堆栈算法从上到下递归地构建和更新DOM元素。然而，这个算法在执行大型应用程序时可能会占用大量的浏览器计算资源，从而导致卡顿和性能问题

##### 协作式调度
- 该算法将渲染优先级作为关键因素
	- 根据渲染优先级动态重新排序组件树的渲染顺序，从而优先渲染出重要的组件内容，减少UI线程的阻塞
- 可以在渲染并提交到DOM之前，暂停正在进行的任务并优先处理优先级更高的任务，避免了全局锁定
- 将渲染和调和（reconciliation）工作分为小的可中断的任务单元，每个任务单元都有一个优先级，用于帮助React确定哪些任务应该首先被处理
	- 紧急任务（Immediate Priority）
		- 由React触发，用于紧急的更新，例如用户输入
	- 批处理更新（Batched Updates）
		- 将多个更新一起处理来改善性能时使用的
	- 普通更新（Interactive Updates）
		- 用于处理交互事件（例如点击）或组件更新时触发
	- 延迟更新（Deferred Updates）
		- 在空闲时间内执行，用于处理一些不紧急的更新

##### reconciliation
在react16之后，为了优化性能，会先把vdom转换成fiber(树转换成链表)，然后再渲染

ref:
- https://claudiopro.github.io/react-fiber-vs-stack-demo/fiber.html
- https://claudiopro.github.io/react-fiber-vs-stack-demo/stack.html