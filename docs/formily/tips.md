复杂对象调试展示
https://react.formilyjs.org/zh-CN/api/hooks/use-field#%E7%94%A8%E4%BE%8B
```jsx
<code>
	<pre>
		<FormConsumer>
			{(form) => JSON.stringify(form.values, null, 2)}
		</FormConsumer>
	</pre>
</code>
```

获取value
```js
form.query('xxxx').value()
```

select异步搜索
https://antd5.formilyjs.org/zh-CN/components/select#markup-schema-%E5%BC%82%E6%AD%A5%E6%90%9C%E7%B4%A2%E6%A1%88%E4%BE%8B
```js
const useAsyncDataSource = (
  pattern,
  service
) => {
  const keyword = observable.ref('')

  // 添加search动态监听
  onFieldInit(pattern, (field) => {
    field.setComponentProps({
      onSearch: (value: string) => {
        keyword.value = value
      },
    })
  })

  // keyword发生变化，执行请求逻辑
  onFieldReact(pattern, (field: Field) => {
    field.loading = true
    service({ field, keyword: keyword.value }).then(
      action.bound?.((data) => {
        field.dataSource = data
        field.loading = false
      })
    )
  })
}
```

手动更新value
```js
form.setFieldState('xxxx', (state) => {
	state.setValue([
		{
			xxxx,
		}
	])
})
```

手动更新组件props
```js
field.setComponentProps({
	options,
	...
})
```

手动更新装饰器props
```js
field.setDecoratorProps({
	...
})
```

手动更新value
```js
field.setValue(...)
```

field值变化时，更新其他field
```js
createForm({
    ...
    effects() {
        onFieldValueChange('attr', (field) => {
            // 取出对应目标
            const target = form.query('attr').take()

            target.setDecoratorProps(..)
        })
    }
})
```

删除数据
```js
form.deleteValuesIn('xxx')
```

触发校验
```js
field.validate()
```

字段批量显隐
```js
form.setFieldState('a.*(a1, a2.*(a2-1, a2-2.*))', (state) => {
	state.visible = true
})

// 不存在父级key
form.setFieldState("*(a, b, c)", (state) => {
	state.visible = false
})

// 非a,b的所有字段
form.setFieldState("*(!a, b)"", (state) => {
	state.visible = false
})

// 显示数据中某个元素以及元素下的节点
form.setFieldState(`data.*(${index}, ${index}.*)`, (state) => {
	state.hidden = false
})

// 操作数组元素下的某个属性，此处*相关于index
form.setFieldState(`data.*.attr)`, (state) => {
	...
})
```

SchemaField.Void
该组件，需要添加name属性，不添加，默认name为`NO_NAME_FIELD_$0`

Markup、JSON Schema混合
```jsx
const SchemaField = createSchemaField({
    components: {
        RecursionField,
        ...
    },
})

<SchemaField>
    ...markups
    <SchemaField.Void
        x-component="RecursionField"
        x-component-props={{
            schema: jsonSchema,
        }}
    />
    ...markups
</SchemaField>
```

换行展示
```jsx
<SchemaField.String x-decorator="FormItem" />
```

FormItem独占两行
```js
<SchemaField.String
	...
	x-decorator-props={{
		gridSpan: 2,
	}}
	...
/>
```

自定义组件渲染
```jsx
<SchemaField.Array
	name="xxxxx"
	x-component="ArrayItems"
	x-decorator="FormItem"
	x-decorator-props={{
		...
	}}

	// 通过注册的组件渲染
	<SchemaField.Object
		x-component="自定义组件名称"
		x-component-props={{
			...
		}}
	/>
	// 通过jsx渲染
	<SchemaField.Void
		x-component={() => {
			return (
				<div className={styles.xxx}>...</div>
			)
		}}
	/>
</SchemaField.Array>
```

布局控制
```jsx
<SchemaField>
	<SchemaField.Void
		x-decorator="FormGrid"
		x-decorator-props={{
			...
			https://antd5.formilyjs.org/zh-CN/components/form-grid#formgrid-api
		}}
	>				
</SchemaField>
```

数组元素逻辑处理
```jsx
<SchemaField.Array>
	...
	<SchemaField.Void x-decorator="ArrayItems.Item">
		<SchemaField.Object
			x-component="自定义组件"
		/>
	</SchemaField.Void>
	...
</SchemaField.Array>

// 自定义组件
// https://react.formilyjs.org/zh-CN/api/components/array-field
export default () => {
	// 获取当前元素的内容
	const field = useField()
	// 获取当前元素的下标
	const index = ArrayItems.useIndex()
}
```

x-reactions条件显隐
```js
x-reactions={{
	dependencies: ['a'],
	fulfill: {
		state: {
			visible: '{{$deps[0] === "xxxxxx"}}'
		}
	},
}}

x-reactions={{
	fulfill: {
		state: {
			visible: '{{$values.XXX === "xxxxxx"}}'
		}
	},
}}

x-reactions={(field) => {
    const [a, b] = field.value

    field.selfErrors = ''

    if (!a || !b) {
        field.selfErrors = 'value is required'
    } 
}}
```

ArrayItems
```jsx
const SubItem = () => {
    const idx = ArrayItems.useIndex()

    return (
        <SchemaField>
            <SchemaField.Void x-component="ArrayItems.SortHandle" />
            <SchemaField.Object
                x-decorator="FormGrid"
                x-decorator-props={{
                    maxColumns: 2,
                    className: "px-8",
                }}
            >
                <SchemaField.String
                    required
                    name="xxx"
                    title='xxx'
                    x-decorator="FormItem"
                    x-component="xxx"
                />
            </SchemaField.Object>
            // 保持最少有一个选项
            {
                idx && (
                    <SchemaField.Void x-component="ArrayItems.Remove" />
                )
            }
        </SchemaField>
    )
}

<SchemaField>
    <SchemaField.Array
        name="values"
        title=" "
        x-component="ArrayItems"
    >
        <SchemaField.Void
            x-component={SubItem}
            x-decorator="ArrayItems.Item"
        />
        <SchemaField.Void
            x-component="ArrayItems.Addition"
            title='xxxx'
        />
    </SchemaField.Array>
</SchemaField>
```

自定义组件校验
```jsx
const field = useField()

useEffect(() => {
	field.selfErrors = ""

	if (xxxxx) {
		field.selfErrors = "该字段是必填字段"
		return
	}
}, [....])
```

数组数据，减少处理
```js
import { onFieldInputValueChange } from "@formily/core"

...
 effects() {
	onFieldInputValueChange("数组键名", callback)
},
...
```

数组添加默认值
https://antd5.formilyjs.org/components/array-items#arrayitemsaddition
```jsx
<SchemaField.Void 
	x-component="ArrayItems.Addition"
	x-component-props={{
		defaultValue: {
			key: value
		},
	}}
/>
```

label过长换行
```jsx
...
x-decorator="FormItem"
x-decorator-props={{
	labelWrap: true,
}}
...
```

清除error报错
```js
// 清除所有
form.clearErrors()
// 清除特定字段
form.clearErrors('key')
```

配合antd-modal组件使用
```jsx
<Modal footer={null}>
	<FormDialog.Footer>
		<Space>
			<Submit onSubmit={...}>...</Submit>
		</Space>
		</FormDialog.Footer>
	</Form>
</Modal>
```

配合antd-drawer组件使用
```jsx
<Drawer>
	<Form>
	<FormDrawer.Extra>
		<FormButtonGroup align="right">
			<Submit>...</Submit>
		</FormButtonGroup>
	</FormDrawer.Extra>
	</Form>
</Drawer>
```

refs:
- 经验汇总
	- https://fishedee.com/2021/07/14/Formily%E7%9A%84core%E7%9A%84%E7%BB%8F%E9%AA%8C%E6%B1%87%E6%80%BB/
- 校验
	- https://formilyjs.org/zh-CN/guide/advanced/validate
- 显隐规则
	- https://core.formilyjs.org/zh-CN/guide/field#%E6%98%BE%E9%9A%90%E8%A7%84%E5%88%99