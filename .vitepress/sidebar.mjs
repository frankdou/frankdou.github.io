import fs from 'node:fs'
import path from 'node:path'

const docsRoot = path.resolve('docs')

function compare(a, b) {
  return a.text.localeCompare(b.text, 'zh-CN', { numeric: true })
}

function buildGroup(relativeDir) {
  const absoluteDir = path.join(docsRoot, relativeDir)
  const groups = []
  const pages = []

  for (const entry of fs.readdirSync(absoluteDir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue

    const relative = relativeDir ? path.join(relativeDir, entry.name) : entry.name

    if (entry.isDirectory()) {
      const children = buildGroup(relative)
      if (children.length > 0) {
        groups.push({ text: entry.name, collapsed: true, items: children })
      }
    } else if (entry.name.endsWith('.md') && entry.name !== 'index.md') {
      pages.push({
        text: entry.name.slice(0, -3),
        link: '/' + relative.slice(0, -3).split(path.sep).join('/')
      })
    }
  }

  groups.sort(compare)
  pages.sort(compare)
  return [...groups, ...pages]
}

export const sidebar = buildGroup('')
