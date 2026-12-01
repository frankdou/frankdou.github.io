#### rpc（remote procedure call）远程调用协议

##### rpc框架
- 跨语言
	- gRPC
	- Thrift
- 特定语言
	- java
	    - Dubbo
	    - Spring Cloud

##### 特点
- 服务器之间的通信
- 使用特有服务进行寻址，不一定使用dns作为寻址服务（内网不划算）
- 使用vip（虚拟ip）等标识符，到寻址服务器获取真正的ip
- 处于应用层，一般不使用http，基于tcp或udp
- 二进制协议
	- 更小的数据体积
	- 更快的编解码速率


```
//test.proto
message Course {
    required float id = 1;
    required string name = 2;
    repeated Lesson lesson = 3;
}
```

```javascript
const protobuf = require('protocol-buffers');
const schemas = protobuf(fs.readFileSync(`${__dirname}/test.proto`));

const buffer = schemas.Course.encode({
    id: 4,
    name: 'hh',
    lesson: []
})

console.log(schemas);
console.log(buffer);
console.log(schemas.Course.decode(buffer));

//输出
Messages {
  Course: {
    type: 2,
    message: true,
    name: 'Course',
    buffer: true,
    encode: [Function: encode] { bytes: 0 },
    decode: [Function: decode] { bytes: 0 },
    encodingLength: [Function: encodingLength],
    dependencies: [ [Object], [Object], [Object] ]
  }
}
<Buffer 0d 00 00 80 40 12 02 68 68>
{ id: 4, name: 'hh', lesson: [] }
```

##### 与ajax区别
- 客户端于服务器之间的通信
- 使用dns进行寻址（通过dns服务，使用域名寻找ip，再使用ip进行请求）
