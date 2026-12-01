组件设计原则
- props数量尽可能少
- 根据数据边界划分组件，让组件功能尽可能`单一`，组合使用
- state逻辑抽取上提，下层组件只单纯渲染

PureComponent
- 省去手写`shouldComponentUpdate`的比较逻辑
- 只是浅层比较
- 类似memo

props解构向下传参
```javascript
<Result {...result} query={query} />
```

input校验
```javascript
<input 
  className='input' 
  type="text"
  pattern="[0-9]*"
  value={query}
  placeholder="请输入
/>
```

debounce
```typescript
import { useRef, useEffect, useCallback } from 'react';

const useDebounce = <T extends (...args: any[]) => any>(
  fn: T,
  ms: number = 600,
) => {
  const timer = useRef<ReturnType<typeof setTimeout> | null>();
  const ref = useRef<T | null>(fn);

  useEffect(() => {
    ref.current = fn
  }, [fn])

  return useCallback((...args: any) => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }

    timer.current = setTimeout(() => ref.current?.(...args), ms);
  }, [])
};

export default useDebounce;
```
- https://gist.github.com/ca0v/73a31f57b397606c9813472f7493a940
- https://github.com/xnimorz/use-debounce
- https://juejin.cn/post/6969572789581938718

获取组件html
```js
import { renderToString } from "react-dom/server"
//renderToStaticMarkup

renderToString(<Compo />)
```

渲染html字符串
```jsx
<div dangerouslySetInnerHTML={{ __html: content }} />
```

初始化渲染判断
https://stackoverflow.com/questions/53179075/with-useeffect-how-can-i-skip-applying-an-effect-upon-the-initial-render

取消之前的请求
https://stackoverflow.com/questions/53861916/canceling-an-axios-rest-call-in-react-hooks-useeffects-cleanup-failing

动态refs
https://blog.abiolaajibola.com.ng/how-to-dynamically-add-refs-in-react

远程加载组件
https://www.npmjs.com/package/@shopify/react-import-remote

事件捕获
https://react.dev/learn/responding-to-events#stopping-propagation
```js
<div onClickCapture={() => { /* this runs first */ }}>
  <button onClick={e => e.stopPropagation()} />
  <button onClick={e => e.stopPropagation()} />
</div>
```