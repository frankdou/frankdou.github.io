import fs from 'node:fs'
import path from 'node:path'
import { sidebar } from '../.vitepress/sidebar.mjs'

const dist = path.resolve('.vitepress/dist')

// GitHub Pages skips dotfiles unless .nojekyll is present.
fs.writeFileSync(path.join(dist, '.nojekyll'), '')

function firstLink(items) {
  for (const item of items) {
    if (item.items && item.items.length) {
      const found = firstLink(item.items)
      if (found) return found
    } else if (item.link) {
      return item.link
    }
  }
  return null
}

function collectHtml(dir) {
  const files = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...collectHtml(full))
    } else if (entry.name.endsWith('.html') && entry.name !== '404.html') {
      files.push(full)
    }
  }
  return files
}

let count = 0
for (const file of collectHtml(dist)) {
  if (file === path.join(dist, 'index.html')) continue
  const targetDir = file.slice(0, -'.html'.length)
  fs.mkdirSync(targetDir, { recursive: true })
  fs.copyFileSync(file, path.join(targetDir, 'index.html'))
  count += 1
}

console.log(`postbuild: generated ${count} directory index files and .nojekyll`)

// VitePress build only copies <srcDir>/public; images live in the root
// public/ directory, so copy them into dist here.
const publicDir = path.resolve('public')
if (fs.existsSync(publicDir)) {
  fs.cpSync(publicDir, dist, { recursive: true })
}

// Root redirect to the first article so / is not a 404.
const target = firstLink(sidebar)
if (target) {
  const url = encodeURI(target)
  fs.writeFileSync(
    path.join(dist, 'index.html'),
    `<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8">
    <meta http-equiv="refresh" content="0; url=${url}">
    <link rel="canonical" href="${url}">
  </head>
  <body>
    <p>正在跳转到 <a href="${url}">${target}</a> …</p>
  </body>
</html>
`,
    'utf8'
  )
  console.log(`postbuild: root redirect -> ${target}`)
}
