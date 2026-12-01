通过`React.forwardRef` 创建的React组件，能够接受**ref**属性，并转发至组件树下的其他组件

```jsx
import { forwardRef, useRef } from 'react';

const FancyButton = forwardRef((props, ref) => (
  <button ref={ref}>
    {props.children}
  </button>
));

// 通过ref访问dom
const ref = useRef(null)
<FancyButton ref={ref}>Click me!</FancyButton>;
```

- https://zh-hans.reactjs.org/docs/react-api.html#reactforwardref
- https://juejin.cn/post/7175174485534834749

父级调用子组件方法
```js
import { forwardRef, useImperativeHandle } from 'react';

const ChildComponent = forwardRef(function MyInput(props, ref) {
  useImperativeHandle(ref, () => {
    return {
      // ... your methods ...
    };
  }, []);
})
```

- https://react.dev/reference/react/useImperativeHandle#useimperativehandle
- https://stackoverflow.com/questions/44672021/call-child-component-method-from-parent-component-in-reactjs