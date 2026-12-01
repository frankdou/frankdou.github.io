```javascript
computed: {
    project: {
        get() {
            return this.$attrs.project;
        },
        set(value) {
            this.$emit('update:project', value);
        }
    },
    namespace: {
        get() {
            return this.$attrs.namespace;
        },
        set(value) {
            this.$emit('update:namespace', value);
        }
    },
}
```

