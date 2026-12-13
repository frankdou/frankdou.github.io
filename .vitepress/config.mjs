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
        // 修 VPLocalSearchBox 两处硬编码限制（构建前源码替换，不复制整份组件）：
        // 1) .slice(0, 16)：命中较多时相关内容被截断（如搜「100倍」排在第 23 位）→ 提到 100。
        //    不设更大：每条结果都会 fetchExcerpt（动态 import 页面 + mount Vue app 抓摘要），
        //    上限过高会让宽泛词（如「配置」）一次挂载过多组件拖慢页面。100 已远超原 16，够用。
        // 2) LRUCache(16)：摘要缓存按页面存，只存 16 个。单次搜索结果跨页面数超过它时，
        //    先处理页面的摘要 map 会被后处理的挤掉，导致「匹配到但摘要为空」。
        //    上限 100 条最多涉及 100 个页面，缓存 300 保证单次搜索内不被淘汰。
        name: 'vp-search-fix-limits',
        enforce: 'pre',
        transform(code, id) {
          if (!id.includes('VPLocalSearchBox')) return
          let out = code
          if (out.includes('.slice(0, 16)')) {
            out = out.replace('.slice(0, 16)', '.slice(0, 100)')
          }
          if (out.includes('new LRUCache<string, Map<string, string>>(16)')) {
            out = out.replace(
              'new LRUCache<string, Map<string, string>>(16)',
              'new LRUCache<string, Map<string, string>>(300)'
            )
          }
          return out !== code ? { code: out, map: null } : undefined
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
            // 第一个 h2 之前的正文通常由注入的隐藏锚点 (#_) 承接，裸 preamble 丢弃
            // 以免产生无锚点段。但注入可能因幂等误判（文档自带 id="_"）或 preamble
            // token 类型未覆盖而失效；此时若无 #_ 段且首段有正文，兜底补回，
            // 保证这部分内容至少能进索引被检索到。
            const preamble = chunks.shift()
            const sections = []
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
            // 兜底：若整篇没有任何 #_ 锚点段（注入失效），且首段裸正文非空，
            // 补回一个无锚点段。抓取摘要时它 text 可能为空，但至少正文进了索引、
            // 搜索能命中，不会整段内容凭空消失。
            if (!sections.some((s) => s.anchor === '_')) {
              const preambleText = clean(preamble || '')
              if (preambleText) {
                sections.unshift({ anchor: '', titles: [name], text: preambleText })
              }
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
            // 只按正文匹配，不搜标题。VitePress 默认给 title 加 8 倍权重，
            // 导致正文没提及、只是标题沾边的文档（如「xx配置」）霸占前排，
            // 点开却高亮不到任何内容。关掉标题字段后，命中的都是正文真正
            // 包含的段落，摘要里能看到关键词高亮。
            fields: ['text'],
            // 只对长词（>6）开启模糊匹配（允许 1 次编辑），短词精确匹配。
            // 否则 sitem 之类会误命中 site。返回值是绝对编辑距离，0 表示关闭。
            // 注意：此函数会被序列化到浏览器端，必须自包含。
            fuzzy: (term) => (term.length > 6 ? 1 : 0),
            prefix: true,
            // 只搜 text，boost 里 title/titles 已不参与，留 text 即可
            boost: { text: 1 }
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
