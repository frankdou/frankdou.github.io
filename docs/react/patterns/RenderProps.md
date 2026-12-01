具有render prop（不一定非得render的属性）的组件接受一个返回React元素的函数，并在组件内部通过调用此函数来实现自己的渲染逻辑

```jsx
import { useState, useCallback } from "react"

function CounterRenderProps() {
    const [count, setCount] = useState(0)

    const increment = useCallback(() => {
        setCount(count + 1)
    }, [count])

    const decrement = useCallback(() => {
        setCount(count - 1)
    }, [count])

    return children({ count, increment, decrement })
}

function CounterrenderPropsexamples() {
    return(
        <CounterRenderProps>
            {({ count, increment, decrement }) => {
                return (
                    <div>
                        <button onClick={decrement}>-</button> 
                        <span> {count}</span> 
                        <button onClick={increment}>+</button> 
                    </div>
                )
            }}
        </CounterRenderProps>
    );
}
```

refs：
- https://zh-hans.react.dev/reference/react/Children#calling-a-render-prop-to-customize-rendering
- https://segmentfault.com/a/1190000021261588