> 又叫复合组件

自定义组件渲染

自定义props

#### React.Children

##### map

```jsx
class IgnoreFirstChild extends React.Component {
  render() {
    const children = this.props.children
    return (
      <div>
        {React.Children.map(children, (child, i) => {
          // Ignore the first child
          if (i < 1) return
          return child
        })}
      </div>
    )
  }
}

<IgnoreFirstChild>
  <h1>1111</h1> // 这个会被忽略
  <h1>2222</h1> 
  <h1>3333</h1> 
  <h1>444</h1> 
</IgnoreFirstChild>
```

##### count

```jsx
class ChildrenCounter extends React.Component {
  render() {
    return <p>React.Children.count(this.props.children)</p>
  }
}


// 输出 1
<ChildrenCounter>
  Second!
</ChildrenCounter>

// 输出 2
<ChildrenCounter>
  <p>First</p>
  <ChildComponent />
</ChildrenCounter>

// 输出 3
<ChildrenCounter>
  {() => <h1>First!</h1>}
  Second!
  <p>Third!</p>
</ChildrenCounter
```

##### cloneElement

```jsx
const renderCustomElement = () => {
  return React.children.map(child => {
     return React.cloneElement(child, {
       a: 11111
     })
  })
}
```

refs：

https://segmentfault.com/a/1190000011527160
