###### setup
- 只会在组建初始化时，执行一次
- 建立`输入` => `输出`的连接
- 输出依照输入的改变而改变
- `setup` 是一个特殊的钩子，专门用于组合式 API
```vue
<script lang="ts">
import { ref } from 'vue'

export default {
  setup() {
    const count = ref(0)

	function increment() { 
		// 在 JavaScript 中需要 .value 
		count.value++ 
	}
    
    return {
      count
    }
  }
}
</script>

<template>
	<button @click="increment"> {{ count }} </button>
</template>
```
单文件组件 (SFC) 
使用 `<script setup>` 简化代码
```vue
<script setup>
import { ref } from 'vue'

const count = ref(0)

function increment() {
  count.value++
}
</script>

<template>
  <button @click="increment">
    {{ count }}
  </button>
</template>
```
###### ref
- 当一个组件首次渲染时，Vue 会追踪在渲染过程中使用的每一个 ref。然后，当一个 ref 被修改时，它会触发追踪它的组件的一次重新渲染。
- 可以将 ref 传递给函数，保留对最新值和响应式连接的访问。
- Ref可以持有任何类型的值，包括深层嵌套的对象、数组或者 JavaScript 内置的数据结构
- 普通变量，通过 getter 和 setter 方法来拦截对象属性的 get 和 set 操作
- 非原始值将通过 reactive() 转换为响应式代理
- 可以通过 shallowRef 来放弃深层响应性

watch监听ref对象，在回调函数返回解包的值
```js
// 直接侦听一个ref
const count = ref(0)
watch(count, (count, prevCount) => {
// count === count.value
})
```
模板中使用
```html
<span>{{ title }}</span>
```
使用reactive嵌套ref
```javascript
const count = ref(0)
const state = reactive({
	count
})

console.log(state.count) // 0

state.count = 1
console.log(count.value) // 1
```
###### shallowRef
和 ref() 不同，不会被深层递归地转为响应式。只有对 .value 的访问是响应式的
```js
const shallowArray = shallowRef([
  /* 巨大的列表，里面包含深层的对象 */
])

// 这不会触发更新...
shallowArray.value.push(newObject)
// 这才会触发更新
shallowArray.value = [...shallowArray.value, newObject]

// 这不会触发更新...
shallowArray.value[0].foo = 1
// 这才会触发更新
shallowArray.value = [
  {
    ...shallowArray.value[0],
    foo: 1
  },
  ...shallowArray.value.slice(1)
]
```
###### reactive
- `reactive()` 将深层地转换对象：当访问嵌套对象时，它们也会被 `reactive()` 包装
- 当 ref 的值是一个对象时，`ref()` 也会在内部调用`reactive()`
- vue3响应式基于proxy实现
	- proxy的target必须是复杂数据类型
	- 基础数据类型，每一次赋值都是全新的对象，所以根本无法代理
	- ref通过创建内部状态，将值挂在value上，所以ref生成的对象，要通过value使用
- 有限的值类型
	- 它只能用于对象类型 (对象、数组和如 Map、Set 这样的集合类型)。它不能持有如 string、number 或 boolean 这样的原始类型
- 不能替换整个对象
	- 必须始终保持对响应式对象的相同引用
- 对解构操作不友好
	- 当我们将响应式对象的原始类型属性解构为本地变量时，或者将该属性传递给函数时，我们将丢失响应性连接

```ts
const state = reactive({ count: 0 })

// 当解构时，count 已经与 state.count 断开连接
let { count } = state
// 不会影响原始的 state
count++

// 该函数接收到的是一个普通的数字
// 并且无法追踪 state.count 的变化
// 我们必须传入整个对象以保持响应性
callSomeFunction(state.count)
```
状态共享
- 状态可以独立于组件进行共享使用
- 不兼容SSR
```ts
// shared.ts
import { reactive } from 'vue'

export const state = reactive({
  foo: 1,
  bar: 'Hello'
})
```

```ts
// A.vue
import { state } from './shared.ts'

state.foo += 1
```

```ts
// B.vue
import { state } from './shared.ts'

console.log(state.foo) // 2
```
###### shallowReactive
- 和 `reactive()` 不同，没有深层级的转换
- 只有根级别的属性是响应式的
```js
const state = shallowReactive({
  foo: 1,
  nested: {
    bar: 2
  }
})

// 更改状态自身的属性是响应式的
state.foo++

// ...但下层嵌套对象不会被转为响应式
isReactive(state.nested) // false

// 不是响应式的
state.nested.bar++
```

###### toRaw
将响应式的对象，返回原始对象
```ts
const foo = {}
const reactiveFoo = reactive(foo)

console.log(toRaw(reactiveFoo) === foo) // true
```

###### nextTick
DOM 更新完成后再执行额外的代码，可以使用 nextTick() 全局 API
```js
import { nextTick } from 'vue'

async function increment() {
  count.value++
  await nextTick()
  // 现在 DOM 已经更新了
}
```

###### defineExpose
显式指定 `<script setup>` 组件中要暴露出去，可以被外部组件调用的属性
```vue
<script setup>
import { ref } from 'vue'

const a = 1
const b = ref(2)

defineExpose({
  a,
  b
})
</script>
```

###### defineProps() 和 defineEmits()
用于 `props` 和 `emits` 选项获得完整的类型推导
```ts
//运行时声明
const props = defineProps({ 
	foo: String
})

const props = defineProps({ 
	foo: {
		type: String,
		default: () => 'xxx',
	}
})
//类型声明
const props = defineProps<{ 
	foo: string 
	bar?: number 
}>()

// 默认props
interface Props {
  msg?: string
  labels?: string[]
}

const props = withDefaults(defineProps<Props>(), {
  msg: 'hello',
  labels: () => ['one', 'two']
})
```

```js
const emit = defineEmits<{
  (e: 'change', id: number): void
  (e: 'update', value: string): void
}>()

// 3.3+：另一种更简洁的语法
const emit = defineEmits<{
  change: [id: number] // 具名元组语法
  update: [value: string]
}>()
```
###### 组合式函数
```js
// event.js
import { onMounted, onUnmounted } from 'vue'

export function useEventListener(target, event, callback) {
  // 如果你想的话，
  // 也可以用字符串形式的 CSS 选择器来寻找目标 DOM 元素
  onMounted(() => target.addEventListener(event, callback))
  onUnmounted(() => target.removeEventListener(event, callback))
}
```

```ts
// mouse.js
import { ref } from 'vue'
import { useEventListener } from './event'

export function useMouse() {
  const x = ref(0)
  const y = ref(0)

  useEventListener(window, 'mousemove', (event) => {
    x.value = event.pageX
    y.value = event.pageY
  })

  return { x, y }
}
```