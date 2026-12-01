UMD（Universal Module Definition）代表通用模块定义，旨在允许模块在多种环境中使用，从而实现在不同的环境中使用统一的代码。

- 原理
  - 先判断是否支持 AMD（define 是否存在），存在则使用 AMD 方式加载模块
  - 再判断是否支持 CommonJS 模块格式（exports 是否存在），存在则使用 CommonJS 模块格式
  - 前两个都不存在，则将模块作为全局变量暴露给外部使用（window 或 global）