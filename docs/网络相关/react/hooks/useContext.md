- Context的设计目是为了共享局部（一个组件树）的`全局`数据，例如用户名、主题、配置
- 避免层层同名属性、方法的层层传递，类似vue中的attrs

#### 基础使用
ctx.js
```jsx
import { createContext } from "react"
 
export default createContext(null)
```
parent.jsx
```jsx
import { useState } from 'react'
import Ctx from './ctx'

export default () => {
  const [number, setNumber] = useState(0)
  
  return (
    <Ctx.Provider value={{ number, setNumber }}>
      <...>
        <child />
      </...>
    </Ctx.Provider>
  )
}
```
child.jsx
```jsx
import { useContext } from 'react'

import Ctx from '../ctx'

export default () => {
  const { number, setNumber } = useContext(Ctx)

  return (
    <...>
  )
}
      
或者

export default () => {
  return (
    <Ctx.Consumer>
      { 
        ({ number, setNumber }) => {
        	....
      	}
      }
    </Ctx.Consumer>
  )
}
```

#### 结合reducer使用
TasksContext.js
```js
import { createContext, useContext, useReducer } from 'react';

const TasksContext = createContext(null);

const TasksDispatchContext = createContext(null);

const initialTasks = [...];

const tasksReducer = (tasks, action) => {
  switch (action.type) {
    ...
    case 'deleted': {
      return tasks.filter(t => t.id !== action.id);
    }
    ...
  }
}

export function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(
    tasksReducer,
    initialTasks
  );

  return (
    <TasksContext.Provider value={tasks}>
      <TasksDispatchContext.Provider value={dispatch}>
        {children}
      </TasksDispatchContext.Provider>
    </TasksContext.Provider>
  );
}

export function useTasks() {
  return useContext(TasksContext);
}

export function useTasksDispatch() {
  return useContext(TasksDispatchContext);
}
```
App.js
```jsx
import TaskList from "./TaskList.js"
import { TasksProvider } from "./TasksContext.js"

export default function TaskApp() {
    return (
        <TasksProvider>
            <h1>Day off in Kyoto</h1>
            <TaskList />
        </TasksProvider>
    )
}
```
TaskList.js
```jsx
import { useState, useContext } from "react"
import { useTasks } from "./TasksContext.js"

export default function TaskList() {
    const tasks = useTasks()
    return (
        <ul>
            {tasks.map((task) => (
                ...
            ))}
        </ul>
    )
}
```

refs:
- https://react.dev/learn/scaling-up-with-reducer-and-context
- [Context – React (reactjs.org)](https://zh-hans.reactjs.org/docs/context.html)