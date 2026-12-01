```js
module.exports = ({ mode = "production" }) => ({
    mode,
    // 依赖的lib库
    externals,
    // 入口
    entry: "./src/index.jsx",
    // 产出物配置
    output: {
        // 文件夹 
        path: path.join(__dirname, "./dist"),
        // 入口文件名
		filename: 'index.js',
		// 包名称
        library: 'xxx',
        // 导出模式
        libraryTarget: 'umd',
        globalObject: 'this',
        // 每次编译前是否删除旧的产出
        clean: true,
    },
    ...
}
```