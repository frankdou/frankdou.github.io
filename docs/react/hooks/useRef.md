#### 在重新渲染之间共享数据

- 可以“看作”是在函数组件之外创建的一个变量。
- react不会监听该数据，所以`ref.current`值的修改，不会触发重新渲染
- 通用用作缓存timeoutID、dom的引用

##### 缓存定时器的引用
```jsx
import React, { useState, useCallback, useRef } from "react";
export default function Timer() {
  // 定义 time state 用于保存计时的累积时间
  const [time, setTime] = useState(0);
  // 定义 timer 这样一个容器用于在跨组件渲染之间保存一个变量
  const timer = useRef(null);
  // 开始计时的事件处理函数
  const handleStart = useCallback(() => {
    // 使用 current 属性设置 ref 的值
    timer.current = window.setInterval(() => {
      setTime((time) => time + 1);
    }, 100);
  }, []);
  // 暂停计时的事件处理函数
  const handlePause = useCallback(() => {
    // 使用 clearInterval 来停止计时
    window.clearInterval(timer.current);
    timer.current = null;
  }, []);
  return (
    <div>
      {time / 10} seconds.
      <br />
      <button onClick={handleStart}>Start</button>
      <button onClick={handlePause}>Pause</button>
    </div>
  );
}
```

##### 保存某个 DOM 节点的引用
```jsx
function TextInputWithFocusButton() {
  const inputEl = useRef(null);
  const onButtonClick = () => {
    // current 属性指向了真实的 input 这个 DOM 节点，从而可以调用 focus 方法
    inputEl.current.focus();
  };
  return (
    <>
      <input ref={inputEl} type="text" />
      <button onClick={onButtonClick}>Focus the input</button>
    </>
  );
}
```

##### 一次性的初始化逻辑（需要在函数体执行之前执行，useEffect 是在 render 完后执行）
```jsx
// useSingleton
import { useRef } from 'react';
// 创建一个自定义 Hook 用于执行一次性代码
function useSingleton(callback) {
  // 用一个 called ref 标记 callback 是否执行过
  const called = useRef(false);
  // 如果已经执行过，则直接返回
  if (called.current) return;
  // 第一次调用时直接执行
  callBack();
  // 设置标记为已执行过
  called.current = true;
}

// Component.jsx
import useSingleton from './useSingleton';
const MyComp = () => {
  // 使用自定义 Hook
  useSingleton(() => {
    console.log('这段代码只执行一次');
  });
  return (
    <div>My Component</div>
  );
};
```

##### 循环列表ref合集
```jsx
const itemsRef = useRef(null)
const getMap = () => {
	if (!itemsRef.current) {
		itemsRef.current = new Map()
	}
	return itemsRef.current
}

return {
	...
	{data?.map((item) => {
		<div
			key={item.id}
			ref={(node) => {
				const map = getMap()
				const name = item.name
	
				if (node) {
					map.set(name, node)
				} else {
					map.delete(name)
				}
			}}
	    />	
	})}
	...    
}

```

##### ref 和 state 的不同之处

| ref                                | state                                            |
| ---------------------------------- | ------------------------------------------------ |
| 返回`{ current: initialValue } `     | 返回 state 变量的当前值和一个 state 设置函数`[value, setValue]` |
| "可变" —— 可以像js那样直接修改和更新current的值    | "不可变" ——  必须使用 state 设置函数来修改 state 变量，从而排队重新渲染   |
| 更改时不会触发重新渲染                        | 更改时触发重新渲染                                        |
| 因为不会触发重新渲染，不建议使用ref的值进行渲染，无法做到及时更新 | 因为会触发重新渲染，页面可以使用state进行最新数据的展示                   |


ref:
- https://react.dev/learn/escape-hatches
- https://react.dev/learn/referencing-values-with-refs#differences-between-refs-and-state