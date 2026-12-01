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
