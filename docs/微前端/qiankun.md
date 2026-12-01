##### [qiankun] lifecycle not found from entry exports

qiankun加载子应用后，会使用window[packageName]暴露的出来的生命周期方法进行mount

```
output: {
    library: packageName,
    libraryTarget: 'umd',
},
```

https://github.com/umijs/qiankun/issues/1092#issuecomment-1002435064

##### 样式隔离

strictStyleIsolation

- 原理为shadowDom
- 样式之间的真正隔离

experimentalStyleIsolation

- 原理为子应用的全局前缀
- https://zhuanlan.zhihu.com/p/131022025

##### 项目使用styled-components，重复打开一个子应用，样式丢失

需要关闭`SC_DISABLE_SPEEDY`

https://stackoverflow.com/questions/53486470/react-styled-components-stripped-out-from-production-build

##### antd，Dialog等全局组件插入位置设置

https://ant.design/components/config-provider-cn#%E9%85%8D%E7%BD%AE-getpopupcontainer-%E5%AF%BC%E8%87%B4-modal-%E6%8A%A5%E9%94%99