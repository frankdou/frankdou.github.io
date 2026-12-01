#### 特性

- 可移植
- 体积小
- 加载快
- 二进制格式，浏览器可以解析并运行这种格式，并拥有比 JavaScript 更高的性能和解析速度
- 可以通过编写 C / C++ 代码，通过专门的编译器生成 .wasm 格式的文件，直接运行在浏览器中



##### 步骤

1. 通过 LLVM ，将 C/C++ 源代码编译为LLVM字节码（一种跨语言的底层虚拟机字节码，理论上所有强类型编程语言均可以生成这种字节码）
2. 通过Emscripten中的后端编译器，将LLVM字节码生成asm.js格式的文件（一种特殊的js代码，一些js引擎会将这种格式以比通常的js代码更快的速度运行）
3. Emscripten通过一个名为Binaryen的编译器将asm.js生成为.wasm的WebAssembly文件
   - 由于 WebAssembly 是二进制格式，相比 JavaScript 而言，其代码体积同比小很多
   - 并且由于已经是面向机器码的格式，也无需在运行前对源代码耗费时间进行 JIT 编译操作



##### 应用场景

- 如果存在大量计算，可以将其替换为WebAssembly以提高性能
- https://github.com/mcuking/Awesome-WebAssembly-Applications



##### 案例

https://madewithwebassembly.com/



ref：

https://zhuanlan.zhihu.com/p/30513129