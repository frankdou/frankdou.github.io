

## 目录结构

```text
my-monorepo/
├── apps/                  # 业务应用（可独立部署）
│   ├── web-app/           # Next.js / React / Vue 项目
│   └── admin-dashboard/
│
├── packages/             # 共享库
│   ├── ui/               # 组件库
│   ├── utils/            # 工具函数
│   ├── shared-types/     # 公共类型定义
│   ├── config-eslint/    # ESLint 配置
│   └── config-typescript/# TSConfig 配置
│
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── tsconfig.json
└── .npmrc
```

---

# Workspace 配置

```yaml
packages:
  - "apps/**"
  - "packages/**"
```

---

# 根目录职责

根目录只负责管理整个仓库。不要在根目录安装业务依赖。

示例：

```json
{
  "name": "my-monorepo",
  "private": true,
  "packageManager": "pnpm@10",

  "scripts": {
    "dev": "pnpm dev",
    "build": "pnpm build",
    "lint": "pnpm lint"
  },

  "devDependencies": {
    "husky": "^9.0.0",
    "lint-staged": "^15.0.0"
  }
}
```
---

# 创建共享包

```text
packages/
└── utils/
    ├── src/
    │   └── index.ts
    └── package.json
```

`packages/utils/package.json`

```json
{
  "name": "@my-project/utils",
  "version": "1.0.0",
  "exports": {
    ".": "./src/index.ts"
  }
}
```

- name必须唯一
- 后续其他项目通过该名称引用

---

# 使用 workspace 协议

当业务项目依赖内部包时：

`apps/web-app/package.json`

```json
{
  "dependencies": {
    "@my-project/utils": "workspace:^"
  }
}
```

推荐使用：

```json
"workspace:^"
```

常见写法：

```json
"workspace:*"
"workspace:^"
"workspace:~"
"workspace:1.0.0"
```

区别如下：

| 写法              | 说明            |
| --------------- | ------------- |
| workspace:*     | 使用任意本地版本      |
| workspace:^     | 发布时转换为 ^1.0.0 |
| workspace:~     | 发布时转换为 ~1.0.0 |
| workspace:1.0.0 | 固定版本          |

---

# 安装依赖

## 给指定项目安装依赖

```bash
pnpm --filter web-app add axios
```

简写：

```bash
pnpm -F web-app add axios
```

---

## 给根目录安装依赖

例如安装 Turbo：

```bash
pnpm add -Dw turbo
```

等价于：

```bash
pnpm add --save-dev -w turbo
```


- `-D` 表示 devDependency
- `-w` 表示安装到 Workspace Root
    
---

# 导入共享包

```ts
import { formatDate } from "@my-project/utils";
```

---

# 执行命令

## 单个项目

启动：

```bash
pnpm -F web-app dev
```

构建：

```bash
pnpm -F web-app build
```

Lint：

```bash
pnpm -F web-app lint
```

---

## 所有项目

执行全部 lint：

```bash
pnpm -r run lint
```

执行全部 build：

```bash
pnpm -r run build
```

---

# 构建顺序

假设依赖关系如下：

```text
utils
 ↓
ui
 ↓
web-app
```

执行：

```bash
pnpm -r build
```

pnpm 会自动按照依赖拓扑排序：

```text
utils
 ↓
ui
 ↓
web-app
```

无需手动控制构建顺序。

---

# 清理依赖

重新安装：

```bash
pnpm install --force
```

清理缓存：

```bash
pnpm store prune
```

如果需要彻底重装：

```bash
// 用于清理当前工作目录中所有未被追踪的文件和文件夹
git clean -xfd
pnpm install
```

注意：

```bash
pnpm -r exec rm -rf node_modules
```

---

# CI 推荐配置


```bash
// 安装依赖
pnpm install --frozen-lockfile
pnpm build
```
