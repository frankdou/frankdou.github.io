##### typeRoots

用来指定类型声明文件查找路径，默认为`node_modules/@types`

##### types

- 默认引入@types下所有包
- 部分引入，可以通过`types`指定模块名

```typescript
{
  "compilerOptions": {
    "types": ["jquery"]
  }
}
```

refs:
https://2ality.com/2025/01/tsconfig-json.html