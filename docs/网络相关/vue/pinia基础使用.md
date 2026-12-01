vue2版本

src/stores/index.js
```js
import Vue from "vue";
import { createPinia, PiniaVuePlugin } from "pinia";

Vue.use(PiniaVuePlugin);

const pinia = createPinia();

export default pinia;

```

src/main.js
```js
import Vue from "vue";
import pinia from "~/stores";

....

new Vue({
    ...,
    pinia,
}).$mount("#app");
```

src/stores/counter.js
```js
import { defineStore } from "pinia";

export const useCounterStore = defineStore("counter", {
    state: () => ({
        count: 0,
    }),
    actions: {
        increment() {
            this.count++;
        },
        randomizeCounter() {
            this.count = Math.round(100 * Math.random());
        },
    },
});

```


``` vue
<template>
    <div>
        <button @click="increment">{{ count }}</button>
        <button @click="randomizeCounter">{{ count }}</button>
    </div>
</template>

<script>
import { mapState, mapActions } from "pinia"; //引入映射函数
import { useCounterStore } from "~/stores/counter";
export default {
    computed: {
        ...mapState(useCounterStore, ["count"]),
    },

    data() {
        return {};
    },

    mounted() {},

    methods: {
        ...mapActions(useDemoStore, ["increment", "randomizeCounter"]),
    },
};
</script>
```

基础store初始化
```js
import Vue from "vue";
import pinia from "~/stores";
import { useXXXXStore } from "~/stores/xxxx";
...

new Vue({
	...
    pinia,
}).$mount("#app");

// 初始化
const xxxxStore = useXXXXStore();
xxxxStore.init();
```

##### 持久化
```js
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
```

```js
import { defineStore } from 'pinia'

export const xxxxStore = defineStore('store', {
	...
	persist: {
	    storage: sessionStorage,
	    paths: ['someState'],
	},
	//persist: true, 默认使用localStorage
})
```