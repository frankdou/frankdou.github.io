import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import { sidebar } from './sidebar.mjs'

export default defineConfig({
  title: 'Notes',
  description: '',
  lang: 'zh-CN',
  base: '/',
  srcDir: 'docs',
  cleanUrls: true,
  ignoreDeadLinks: true,

  vite: {
    // VitePress 1.x 不支持 publicDir 配置，dev 服务默认找 docs/public。
    // 图片实际放在项目根 public/，这里覆盖 Vite 静态资源目录指向它。
    publicDir: fileURLToPath(new URL('../public', import.meta.url)),
    plugins: [
      {
        // 默认主题的 VPLocalSearchBox 硬编码 .slice(0, 16) 只显示前 16 条，
        // 命中较多时相关内容（如搜「100」）会被截断。这里在构建前把上限提到
        // 1000（站点规模远达不到，等同于不截断）。保留 as 断言所需的链式结构，
        // 只改这一处，不复制整份组件，避免维护负担。
        name: 'vp-search-unlimit-results',
        enforce: 'pre',
        transform(code, id) {
          if (id.includes('VPLocalSearchBox') && code.includes('.slice(0, 16)')) {
            return { code: code.replace('.slice(0, 16)', '.slice(0, 1000)'), map: null }
          }
        }
      }
    ]
  },

  // 给「无标题」或「标题前有正文」文档在开头插入一个隐藏的 h2 锚点（id="_"）。
  // VitePress 的搜索摘要是按结果 id 的 #anchor 去渲染后页面里抓对应标题后的内容；
  // 没有锚点的段抓不到摘要，只会显示标题。插入隐藏标题后这部分正文即可正常展示。
  markdown: {
    config: (md) => {
      // 必须插在 anchor 规则之前，让 anchor 插件为它生成 <a href="#_">，
      // 搜索摘要提取依赖这个 a 标签。
      md.core.ruler.before('anchor', 'inject-search-anchor', (state) => {
        const tokens = state.tokens
        // 幂等：已注入过就不再叠加
        if (tokens.some((t) => t.type === 'heading_open' && t.attrGet('id') === '_')) return
        // VitePress 默认丢弃第一个标题之前的正文，那部分会变成无锚点段，
        // 搜索摘要按 #anchor 抓取，无锚点则只显示标题。
        // 所以：无标题、或标题前有实质正文，都要在开头注入一个隐藏标题。
        const firstHeading = tokens.findIndex((t) => t.type === 'heading_open')
        const preamble = firstHeading === -1 ? tokens : tokens.slice(0, firstHeading)
        const hasPreamble = preamble.some(
          (t) => ['inline', 'fence', 'code_block', 'html_block'].includes(t.type) && t.content?.trim()
        )
        if (!hasPreamble) return
        const open = new state.Token('heading_open', 'h2', 1)
        open.attrSet('id', '_')
        // ignore-header 让 VitePress 目录过滤忽略它，vp-search-anchor 用于 CSS 隐藏
        open.attrSet('class', 'vp-search-anchor ignore-header')
        const inline = new state.Token('inline', '', 0)
        inline.content = '正文'
        const text = new state.Token('text', '', 0)
        text.content = '正文'
        inline.children = [text]
        const close = new state.Token('heading_close', 'h2', -1)
        state.tokens.unshift(open, inline, close)
      })
    }
  },

  head: [
    ['meta', { name: 'theme-color', content: '#ffffff' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: '' }]
  ],

  themeConfig: {
    nav: [
      { text: 'GitHub', link: 'https://github.com/frankdou/frankdou.github.io' }
    ],
    sidebar,
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: { text: '最后更新于' },

    search: {
      provider: 'local',
      options: {
        // 搜索结果直接展示命中段落，而不是只显示标题
        detailedView: true,
        miniSearch: {
          // VitePress 默认只按 h2-h6 标题切段：无标题文档整篇不入索引，
          // 第一个标题前的正文也会被丢弃。这里补齐这两部分，让正文和代码块都能被搜到。
          // 注意：此函数同样会被序列化到浏览器端，必须自包含（不引用外部变量）。
          _splitIntoSections: (file, html) => {
            const stripTags = (s) => s.replace(/<[^>]*>/g, '')
            // Shiki 把每行代码包在 span 里，去掉标签后行会粘连；在 span 边界补空格
            const clean = (s) =>
              stripTags(s.replace(/<\/span>\s*<span/g, ' </span><span'))
                .replace(/\s+/g, ' ')
                .trim()
            const name = file.split(/[\\/]/).pop().replace(/\.md$/, '')
            const headingRegex = /<h(\d*).*?>(.*?<a.*? href="#.*?".*?>.*?<\/a>)<\/h\1>/gi
            const chunks = html.split(headingRegex)
            const preamble = chunks.shift()
            const sections = []
            if (preamble && clean(preamble)) {
              sections.push({ anchor: '', titles: [name], text: clean(preamble) })
            }
            let parentTitles = []
            for (let i = 0; i < chunks.length; i += 3) {
              const level = parseInt(chunks[i]) - 1
              const headingResult = /(.*?)<a.*? href="#(.*?)".*?>.*?<\/a>/i.exec(
                chunks[i + 1] || ''
              )
              const anchor = headingResult?.[2] ?? ''
              // 注入的隐藏锚点用文件名作标题，比「正文」更易识别
              const title = anchor === '_' ? name : stripTags(headingResult?.[1] ?? '').trim()
              const text = clean(chunks[i + 2] || '')
              if (!title || !text) continue
              let titles = parentTitles.slice(0, level)
              titles[level] = title
              titles = titles.filter(Boolean)
              sections.push({ anchor, titles, text })
              if (level === 0) parentTitles = [title]
              else parentTitles[level] = title
            }
            return sections
          },
          // 中文按词切分，避免整句被当成一个 token 导致召回率低。
          // 代码里的 snake_case / kebab-case 标识符额外拆出子词，便于按片段搜索。
          // 注意：此函数会被 VitePress 序列化到浏览器端，必须自包含（不引用外部变量）。
          options: {
            tokenize: (text) => {
              if (!globalThis.__vpSegmenter) {
                globalThis.__vpSegmenter = new Intl.Segmenter('zh-CN', {
                  granularity: 'word'
                })
              }
              const tokens = []
              for (const { segment, isWordLike } of globalThis.__vpSegmenter.segment(text)) {
                if (!isWordLike) continue
                const lower = segment.toLowerCase()
                tokens.push(lower)
                for (const sub of lower.split(/[_\-.]+/)) {
                  if (sub && sub !== lower) tokens.push(sub)
                }
              }
              return tokens
            }
          },
          searchOptions: {
            // 只对长词（>6）开启模糊匹配（允许 1 次编辑），短词精确匹配。
            // 否则 sitem 之类会误命中 site。返回值是绝对编辑距离，0 表示关闭。
            // 注意：此函数会被序列化到浏览器端，必须自包含。
            fuzzy: (term) => (term.length > 6 ? 1 : 0),
            prefix: true,
            // 标题命中权重最高，避免正文里偶然提及的词排在真正相关的标题前面
            boost: { title: 8, titles: 2, text: 1 }
          }
        },
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档'
              },
              modal: {
                displayNoResultsMessage: '没有找到相关内容',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭',
                  searchByText: '搜索：'
                }
              }
            }
          }
        }
      }
    }
  }
})
