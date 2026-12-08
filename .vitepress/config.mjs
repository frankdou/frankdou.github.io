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
    publicDir: fileURLToPath(new URL('../public', import.meta.url))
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
          // 中文按词切分，避免整句被当成一个 token 导致召回率低。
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
                if (isWordLike) tokens.push(segment.toLowerCase())
              }
              return tokens
            }
          },
          searchOptions: {
            fuzzy: 0.2,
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
