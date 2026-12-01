setState是异步还是同步？
同步执行，异步更新，是批量更新机制（多个state会合成到一起进行批量更新），造成了异步的假象
https://github.com/Advanced-Frontend/Daily-Interview-Question/issues/17
https://zhuanlan.zhihu.com/p/350332132
```javascript
setAge(age + 1); // setAge(42 + 1)  
setAge(age + 1); // setAge(42 + 1)  
setAge(age + 1); // setAge(42 + 1)

console.log(age) // 43
```

```js
setAge(a => a + 1); // setAge(42 => 43)  
setAge(a => a + 1); // setAge(43 => 44)  
setAge(a => a + 1); // setAge(44 => 45)

setTimeout(() => {
	setCount(6)
	console.log(count); // 6
}, 0);
```

setState中更新其他state
```js
setAge((pre) => {
	setTimeout(() => {
		setAnotherAge(pre)
	}, 0)
	
	return pre
})
```

object删除key
```js
(keyToRemove) => {
	setState(prevState => {
	    const { [keyToRemove]: removed, ...rest } = prevState
	    return rest
	})
}
```

array删除item
https://react.dev/learn/updating-arrays-in-state#removing-from-an-array
```jsx
 setArtists(
	artists.filter(a =>
	  a.id !== artist.id
	)
)
```

array更新item
https://react.dev/learn/updating-arrays-in-state#transforming-an-array
```jsx
const nextShapes = shapes.map(shape => {
  if (shape.type === 'square') {
	// No change
	return shape;
  } else {
	// Return a new circle 50px below
	return {
	  ...shape,
	  y: shape.y + 50,
	};
  }
})

// Re-render with the new array
setShapes(nextShapes);
```

array插入item
https://react.dev/learn/updating-arrays-in-state#inserting-into-an-array
```jsx
const insertAt = 1; 
const nextArtists = [
  ...artists.slice(0, insertAt),
  { id: nextId++, name: name },
  ...artists.slice(insertAt)
];

setArtists(nextArtists);
```

组件state数据保留，避免重渲染丢失状态
- 与jsx返回的逻辑无关
- 与渲染的ui tree有关（树结构不一致，会导致组件删除、重建、重新初始化）
	- 组件位置
	- 包括标签
- 避免依赖组件嵌套式声明
	- 会导致依赖组件每次重新创建，状态无法保留
https://react.dev/learn/preserving-and-resetting-state#same-component-at-the-same-position-preserves-

