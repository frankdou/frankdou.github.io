##### 检查 `.npmrc` 文件
项目级 >  用户级 > 全局级  >  npm 内置 

##### 确定依赖版本，构建依赖树
- 检查项目中lockfile文件
  - 无 
    - 根据 `package.json` 构建依赖树
      - 不管是直接依赖还是子依赖，优先放置在 `node_modules` 根目录
      - 当遇到相同模块时，更高版本的包会安装到顶层目录，即 node_modules 目录；否则会分散在某些依赖的 node_modules 目录，如：node_modules/expect-jsx/node_modules/react 目录
    - 在缓存中依次查找依赖树中的每个包
      - 不存在缓存
        - 从 `npm` 远程仓库下载包
        - 校验包的完整性
        - 将下载的包复制到 `npm` 缓存目录
    - 将下载（缓存）包按照依赖结构解压到 `node_modules`
    - npm安装完成后，会在本地生成一个 `package-lock.json` 文件，它记录了所有依赖项的版本、依赖关系以及安装路径等信息，以确保在不同环境中的安装结果一致
  - 有
    - 检查 `package.json` 中的依赖版本是否和lockfile文件中的依赖有冲突
    - 如果没有冲突，直接跳过获取包信息、构建依赖树过程，开始在缓存中查找包信息，后续过程相同

Ref:
- https://mp.weixin.qq.com/s/Yr2_Jr0wv3yFDEQuGVqdyw
- http://www.conardli.top/blog/article/%E5%89%8D%E7%AB%AF%E5%B7%A5%E7%A8%8B%E5%8C%96/%E5%89%8D%E7%AB%AF%E5%B7%A5%E7%A8%8B%E5%8C%96-%E5%89%96%E6%9E%90npm%E7%9A%84%E5%8C%85%E7%AE%A1%E7%90%86%E6%9C%BA%E5%88%B6%EF%BC%88%E5%AE%8C%E6%95%B4%E7%89%88%EF%BC%89.html#%E4%B8%89%E3%80%81%E5%89%96%E6%9E%90-npm-install-%E5%8E%9F%E7%90%86