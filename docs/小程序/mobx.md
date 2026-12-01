##### store

```javascript
import { configure, observable, action } from 'mobx-miniprogram'

// 不允许在动作外部修改状态
configure({ enforceActions: 'observed' });

export const store = observable({
	//数据
	id: '',
  // 动态key
  starsCache: observable.map(),
  // computed
  get stars() {
    return this.starsCache.toJSON()
  },
  // action
  normalFunction: action(function (newId) {
    this.id = newId
  })
  // action里异步处理	
  asyncFunction: action(function(from) {
  	xxx().then(
    	action("success", () =>{}),
      action("error", () =>{})
    )
	})
})
```

##### page

手工绑定，适用于全部场景

```javascript
import { createStoreBindings } from 'mobx-miniprogram-bindings'
import { store } from '../../store'

Page({
  onLoad() {
    this.storeBindings = createStoreBindings(this, {
      store,
      fields: ['store里数据key', 'store里computed方法名'],
      actions: ['store里action方法名'],
    })
  },
  onShow() {
    this['store里action方法名']
  },
  onHide() {
    this['store里action方法名']
  },
  onUnload() {
  	//在页面 onUnload （自定义组件 detached ）时一定要调用清理函数，否则将导致内存泄漏！
    this.storeBindings.destroyStoreBindings()
  },
})
```

##### Component

Component可以通过手动绑定，实现动态store切换

```javascript
import { storeBindingsBehavior } from 'mobx-miniprogram-bindings'
import { store } from '../../store'

Component({
  behaviors: [storeBindingsBehavior],

  storeBindings: {
    store,
    fields: ['store里数据key', 'store里computed方法名'],
    actions: {
      buttonTap: 'store里action方法名'
    },
  },
  
  data: {
    a: '0',
  },

  methods: {
    onTap(e) {
      //this.buttonTap(e)或直接在wxml使用
    }
  },
})
```

##### Tips

###### `Array<object>`，直接更新对象，列表未按预期刷新

- 使用新数组进行渲染，避免store的observe对象失去相应-

  ```javascript
  //store绑定时
  fields: {
    items: () => {
      return store.items.slice()
    },
  },
  ```

- 或者在store使用computed

  ```javascript
  // 展示用
  get items() {
  	return this.itemsCache.toJSON()
  },
  ```
  
- 该状况下item数据，通过action更新，需要通过以下办法

  ```javascript
  this.items.splice(idx, 1, {...this.items[idx], {....}}
  或者
  this.items[idx] = {...this.items[idx], {....}}
  ```

###### object，动态key，未按预期刷新

```js
target: observable.map(),

update: action(function(key, value) {
	this.target.set(key, value)
})
```

###### 需要在在同一页面、组件绑定多个store

```javascript
import { store as aStore } from '/stores/a'
import { store as bStore } from '/stores/b'

attached: function() {
  this.storeBindings = createStoreBindings(this, {
    store: isA ? aStore : bStore,
    fields: ['a'],
    actions: ['a']
  })

  this.othersStoreBindings = createStoreBindings(this, {
    store: bStore,
    fields: ['b']
  })
},
detached() {
  this.storeBindings.destroyStoreBindings()
  this.othersStoreBindings.destroyStoreBindings()
},
```

###### 异步操作

async/await + runInAction()

```javascript
async update(newId) {
	runInAction(() => {
  	this.id = newId
  })

  try {
    const result = await xxxx({ id: newId })
		...
  } catch (error) {
  	console.log(error)
  }
}
```

