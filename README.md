# 前端笔记

基于 VitePress 的静态博客，部署在 GitHub Pages（`frankdou.github.io`）。

## 目录结构

```
├── docs/                        # 全部文章（Markdown，纯内容）
│   └── <分类>/<子分类>/<文章>.md
├── public/                      # 静态资源（图片），与内容分开
│   └── <分类>/图片.png
├── .vitepress/
│   ├── config.mjs               # 站点配置（标题、搜索、主题文案）
│   ├── sidebar.mjs              # 侧边栏：构建时自动扫描 docs/ 生成
│   └── theme/                   # 主题入口与自定义样式
├── scripts/postbuild.mjs        # 构建后处理（见下文）
└── .github/workflows/deploy.yml # CI：master push → 构建 → 部署 gh-pages
```

## 基础架构逻辑

- **框架**：VitePress 1.x，静态导出，无任何后端。依赖极简（devDependencies 仅 `vitepress` + `commitizen`）。
- **侧边栏**：`sidebar.mjs` 在每次 dev 启动 / 构建时**实时扫描 `docs/` 目录树**自动生成——目录名即分组名，文件名即文章名，按 zh-CN 排序，支持任意深度嵌套。**不需要手动维护任何菜单文件**。
- **全文搜索**：VitePress 内置 local search，纯前端（MiniSearch + `Intl.Segmenter` 中文分词），构建时生成静态索引，无后端服务。
- **图片（publicDir）**：VitePress 1.x 硬编码 publicDir 为 `docs/public`，但本站图片放在根目录 `public/`，靠两处补偿：
  - `config.mjs` 中 `vite.publicDir` 覆盖 → dev 模式直接服务根 `public/`
  - `postbuild.mjs` 中 `cpSync` → 构建时把根 `public/` 复制进 `dist`
- **构建后处理（`postbuild.mjs`）**：
  1. 写入 `.nojekyll`（GitHub Pages 需要）
  2. 为每个 `foo.html` 额外生成 `foo/index.html`，保证无后缀 URL 在 GitHub Pages 上可用（Pages 不支持 cleanUrls 所需的服务器重写）
  3. 复制根 `public/` 进产物
  4. 生成 `index.html` 根路径跳转页，目标动态取侧边栏第一篇文章（文档变化自动跟随，无需维护）

## 如何添加文档

1. 在 `docs/` 下按分类放好 md 文件（新建目录即新建菜单分组）：

   ```
   docs/js/新文章.md          → 侧边栏「js」分组下出现「新文章」
   docs/js/新目录/新文章.md   → 「js」下出现「新目录」子分组
   ```

2. 引用图片：图片放 `public/<分类>/`，md 里写**根路径**：

   ```markdown
   ![说明](/js/图片.png)
   ```

   注意：不要写 `../../public/...` 相对路径，会导致图片不被服务。

3. 本地预览：

   ```bash
   npm run dev       # 开发模式，热更新（运行中新增的文件需重启才出现在菜单）
   ```

4. 提交推送，CI 自动构建部署：

   ```bash
   git add docs/...
   git commit -m "docs: 添加 xxx"
   git push          # GitHub Actions 自动构建并部署到 gh-pages
   ```

就这些——不用改配置、不用更新菜单，侧边栏和搜索索引都会自动跟上。

## 常用命令

| 命令 | 说明 |
|---|---|
| `npm run dev` | 本地开发预览 |
| `npm run build` | 构建静态站到 `.vitepress/dist`（含 postbuild 处理） |
| `npm run preview` | 预览构建产物（与线上一致） |

## 注意事项

- 不要直接双击 `dist/` 里的 HTML 打开——资源是 `/assets/...` 绝对路径，`file://` 下会全部失效。本地看效果用 `npm run dev` 或 `npm run preview`。
- `docs/index.md` 是 dev 模式下的极简首页（`search: false`）；线上构建时它会被跳转页覆盖，访问 `/` 自动跳到第一篇文章。
- 文章 URL = 目录路径（如 `/js/closure`），旧哈希路径（Nextra 时代）已废弃；删除的文章可在 git 历史中找回。
