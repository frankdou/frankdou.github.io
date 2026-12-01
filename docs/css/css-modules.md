通过css名称hash化的方式，避免样式冲突
```css
._23_aKvs-b8bW2Vg3fwHozO {
  background: red;
}
._23_aKvs-b8bW2Vg3fwHozO {
  color: green;
}
._23_aKvs-b8bW2Vg3fwHozO ._13LGdX8RMStbBE9w-t0gZ1 {
  color: green;
}
._23_aKvs-b8bW2Vg3fwHozO ._13LGdX8RMStbBE9w-t0gZ1 .global-class-name {
  color: blue;
}
```

使用webpack，css-loader默认支持`*.module.*`的文件，也可通过配置正则来匹配相关样式文件

##### :global
css modules，避免选择器的名称被hash
```
:global {
	.xxxxx{
		display: flex;
	}
}
```

refs
- https://github.com/css-modules/icss
- https://github.com/css-modules/css-modules
- https://github.com/webpack-contrib/css-loader#features
- https://webpack.docschina.org/loaders/css-loader/#pure-css-css-modules-and-postcss