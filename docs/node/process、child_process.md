##### process

```javascript
//主进程
cluster.isMaster

//创建子进程
cluster.fork()

// cpu核数
require('os').cpus()

//获取当前进程id
process.pid

//获取当前进程工作目录
process.cwd()

//当前进程已运行时间
process.uptime()

//捕获异常信息
process.on(‘uncaughtException’, cb) 

//进程推出监听
process.on(‘exit’, cb）

//标准输出
process.stdout
//标准输入
process.stdin
//标准错误输出
process.stderr
```

##### child_process

```javascript
//会异步地衍生子进程，且不阻塞 Node.js 事件循环
child_process.spawn()
```

##### 一般依据cpu一半的核数，开启子进程

- 部分cpu本就因为处理事件循环任务而存在
- 每个forker的子进程，内存、代码空间都是成倍的消费

##### cluster是怎么工作的

- 代码位于lib/internal/cluster
- 通过on、send接收、发送消息
- 空闲子进程、待处理任务的收集派发