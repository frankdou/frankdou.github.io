- 类array的对象，用来操作字节。性能部分C++实现，非性能部分js实现
- 元素为16进制的两位数（0-255）
- 大小有上限，默认设置为 16kb，它最大可设置为 8Mb

```javascript
const bf1 = Buffer.from('abc')
const bf2 = Buffer.from([1,2,3])
const bf3 = Buffer.alloc(5)

console.log(bf1);
console.log(bf2);
console.log(bf3);

<Buffer 31 32 33>
<Buffer 01 02 03>
<Buffer 00 00 00 00 00>
```

Buffer不同于其他对象，它不经过v8内存分配机制，所以不会有堆内存大小限制

```javascript
const showMem = () => {
    const mem = process.memoryUsage()
    const format = (bytes) => {
        return (bytes/1024/1024).toFixed(2) + 'MB'
    }

    console.log(`
        heapTotal: ${format(mem.heapTotal)}
        heapUsed: ${format(mem.heapUsed)}
        rss: ${format(mem.rss)}
        ----------------------------------------------------------------
    `);
}

// 内存溢出
// const useMem = () => {
//     const size = 20  * 1024 * 1024
//     const arr = new Array(size)
    
//     for (let i = 0; i < size; i++) {
//         arr[i] = 0
//     }

//     return arr;
// }

// rss增长
const useMem = () => {
    const size = 20  * 1024 * 1024
    const buffer = Buffer.alloc(size)
    
    for (let i = 0; i < size; i++) {
        buffer[i] = 0
    }

    return buffer;
}

const total = [];

for (let i = 0; i < 20; i++) {
    showMem();
    total.push(useMem())
}

showMem();
```

##### 内存分配机制

slab机制

- 8kb来区分buffer为大、小对象
- 小于8kb，每次更新分配状态，后续超过可用空间，申请新的slab
- 超过8kb的buffer对象，分配独占的SlowBuffer空间（C++定义）

##### 拼接buffer

```javascript
var fs = require('fs');
var iconv = require("iconv-lite");
var rs = fs.createReadStream('test.md', {highWaterMark: 11});
var chunks = [];
var size = 0;
rs.on('data', function (chunk) {
  chunks.push(chunk);
  size += chunk.length;
});
rs.on('end', function () {
  var buf = Buffer.concat(chunks, size);
  var str = iconv.decode(buf, 'utf8');
  console.log(str);
});
```

