通过JS模拟DOM，对比新旧两个JS对象的最小差异实现局部更新DOM，减少dom操作，提高渲染性能

- 将组件渲染为虚拟DOM
	- 包含该节点在DOM树上的位置、属性、子节点等信息
- 状态发生变化
	- 更新虚拟DOM树，通过比较前后两个虚拟DOM树的变化，确定需要更新的部分
- DOM Diff过程：将需要更新的部分应用到实际的DOM树上
	- 如果需要，还可以通过批处理（batching）将多个DOM操作合并为一个操作，从而减少更新频率

ref：
https://github.com/snabbdom/snabbdom

