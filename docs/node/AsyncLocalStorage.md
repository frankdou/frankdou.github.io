`AsyncLocalStorage` 的核心作用是提供一种机制，允许在特定的 **异步执行上下文**（例如，一个 HTTP 请求的处理流程、一个数据库事务）中存储数据，并且确保只有在该上下文及其后续所有异步回调中才能访问到这些数据，类似于线程局部存储 (Thread Local Storage)。

##### 使用场景
- 追踪请求/事务上下文
	- 可以在接收到请求时，存储该请求的唯一 ID、用户 ID、日志级别等信息
	- 无论后续的 `await`、`setTimeout`、I/O 操作如何调度，这些信息都能被链中的任何部分（如日志库、数据库客户端）轻松且安全地访问到，而无需手动地将这些数据层层传递
- 隔离性
	- 它确保了不同异步流之间的数据是**隔离**的。一个请求的上下文数据不会泄露给另一个同时处理的请求。
- 简化代码
	- 避免了参数的手动层层传递

context.ts
```ts
import { AsyncLocalStorage } from "async_hooks"

// Context 类用于封装 AsyncLocalStorage 的使用，提供一个简洁的 API 来管理异步上下文数据。
class Context {
    // 静态属性 als (Async Local Storage) 实例。
    // 它的存储类型被定义为一个 Map，用于存储键值对形式的上下文数据。
    static als = new AsyncLocalStorage<Map<string, any>>()

    // 静态方法：从当前异步上下文的存储中获取指定键 (key) 的值。
    static get(key: string): any | undefined {
        // 获取当前上下文绑定的 Map 存储对象。如果在 als.run 之外调用，可能返回 undefined。
        const store = this.als.getStore()
        // 如果存储存在，则从 Map 中获取值；否则返回 undefined。
        return store ? store.get(key) : undefined
    }

    // 静态方法：设置当前异步上下文存储中指定键 (key) 的值。
    static set(key: string, value: any): void {
        const store = this.als.getStore()
        // 只有在当前上下文已经有绑定的存储 (通过 als.run 启动) 时，才执行设置操作。
        if (store) store.set(key, value)
    }

    // 静态方法：启动一个新的异步上下文，并在其中执行回调函数 (callback)。
    // context: 初始上下文对象，用于填充新的 Map 存储。
    // callback: 要在新上下文中执行的函数。
    // ...args: 传递给 callback 的参数。
    static run<T>(
        context: { [key: string]: any } | undefined,
        callback: (...args: any[]) => T,
        ...args: any[]
    ): T {
        // 创建一个新的 Map 存储，用传入的 context 对象初始化。
        // Object.entries(context || {}) 将对象转换为 [key, value] 数组，然后用于创建 Map。
        const initialStore = new Map(Object.entries(context || {}))

        // 使用 als.run 启动新的上下文。
        // als.run 会将 initialStore 绑定到当前执行流，并执行 callback。
        // 在 callback 及其所有异步后续操作中，this.als.getStore() 都会返回 initialStore。
        return this.als.run(
            initialStore,
            callback,
            ...args
        ) as T
    }
}

export default Context
```

middleware
```ts
import { Request, Response, NextFunction } from "express"
import Context from "./context"

export default async (req: Request, res: Response, next: NextFunction) => {
	const requestId = randomUUID().slice(0, 8);
    const userId = req.headers['x-user-id'] || 'anonymous_user';

    // 使用 Context.run 启动新的上下文
    Context.run(
	    // 初始上下文数据
        { requestId, userId }, 
        next
    )
}
```

后续获取
```ts
const userId = Context.get("userId")
```