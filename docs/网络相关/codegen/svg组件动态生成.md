webpack方式
```js
{
	test: /\.svg(\?v=\d+\.\d+\.\d+)?$/,
	use: [
	  {
		loader: 'babel-loader',
	  },
	  {
		loader: '@svgr/webpack',
		options: {
		  babel: false,
		  icon: true,
		},
	  },
	],
}
```
通过cli生成react组件
- 命令
```
svgr static/xxx/*.svg --no-dimensions --template icon.js --out-dir 文件夹名称
```
- 模板
```js
const template = (variables, { tpl }) => {
    const { componentName, jsx } = variables
    
    return tpl`
      import React from 'react'
      import Icon from '@ant-design/icons'
   
      ${"\n"}

      const ${componentName} = (props) => (${jsx});

      export default (props) => {
          return (
              <Icon 
                  component={${componentName}}
                  {...props}
              />
          )
      }
  `
}

module.exports = template
```