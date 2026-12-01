##### github仓库的CI、CD
- 添加`.github/workflows`文件夹
- 添加`*.yml`

##### 编译结果缓存
https://nextjs.org/docs/messages/no-cache#github-actions


##### 手动编辑
```yaml
name: Manual Build Windows App

# 设置触发方式为手动触发
on:
  workflow_dispatch:
    inputs:
      build_type:
        description: '选择打包类型'
        required: true
        default: 'build'
        type: choice
        options:
          - 'build:test'
          - 'build:prod'

jobs:
  build-for-windows:
    # 使用 windows 虚拟机，解决 node-gyp 跨平台编译问题
    runs-on: windows-latest

    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: 'npm'

      - name: Install Dependencies
        # 使用 npm ci 确保环境依赖纯净，或者 npm install
        run: npm install

      - name: Run Build Script
        # 根据手动选择的参数运行相应的命令
        run: npm run ${{ github.event.inputs.build_type }}

      - name: Upload Build Result
        uses: actions/upload-artifact@v4
        with:
          name: ${{ github.event.inputs.build_type }}-package
          path: |
            dist/*.exe
          if-no-files-found: error
```

refs：
- https://docs.github.com/en/actions
- https://github.com/actions/setup-node
- https://github.com/vitejs/docs-cn/blob/main/.github/workflows/deploy.yml
- https://www.suhanwijaya.com/posts/use-github-actions-deploy-nextjs-ssg-site