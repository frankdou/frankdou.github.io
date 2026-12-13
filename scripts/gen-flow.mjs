#!/usr/bin/env node
/**
 * 通用流程图生成器：配置 → 静态 SVG。
 *
 * 为什么不用 Mermaid：中文 <br/> 多行节点的高度靠浏览器估算，会裁掉最后一行；
 * 且 Mermaid 代码块只在装了插件的工具里渲染。这里自己算尺寸、直接产出 SVG，
 * 任何 Markdown 工具用 ![](相对路径) 都能看，中文也不会被裁。
 *
 * 用法：
 *   node scripts/gen-flow.mjs <config.json> <output.svg>
 *
 * 配置格式（见 scripts/flows/ssh-two-layer.json）：
 *   {
 *     "nodes": [ { "id": "A", "lines": ["第一行", "第二行"] }, ... ],
 *     "edges": [ { "from": "A", "to": "B", "label": "可选标签" }, ... ]
 *   }
 *   - nodes[].lines 每行独立一行，行数任意，节点高度按行数精确计算
 *   - edges[].label 省略则不画标签；支持自动分层，线性链和分叉都可
 *
 * 配色：深色卡片 + 浅色文字，浅色/深色主题、各类 Markdown 工具下都能看清。
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const FONT = "system-ui, -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif"
const FONT_SIZE = 14
const LINE_H = 20
const PAD_X = 18
const PAD_Y = 12
const MIN_NODE_W = 170
const GAP_X = 28
const GAP_Y = 64
const MARGIN = 20

const C = {
  nodeFill: '#eef1f4',
  nodeStroke: '#c8d1da',
  nodeText: '#1f2328',
  edgeStroke: '#57606a',
  labelFill: '#eef1f4',
  labelText: '#1f2328'
}

// 粗估文字宽度：CJK 和箭头类符号按全角算，ASCII 按 0.58 字宽。
// 宁可高估（节点略宽）也不要低估导致文字溢出。
function measure(s) {
  let w = 0
  for (const ch of String(s)) {
    const cp = ch.codePointAt(0)
    if (cp > 0x2e80 || (cp >= 0x2190 && cp <= 0x2bff)) w += FONT_SIZE
    else w += FONT_SIZE * 0.58
  }
  return w
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const f = (n) => Number(n).toFixed(1)

export function generateFlow({ nodes, edges = [] }) {
  if (!Array.isArray(nodes) || !nodes.length) throw new Error('nodes 不能为空')

  // 1. 节点尺寸：高度 = 内边距 + 行数 × 行高，精确控制，杜绝裁切
  const sized = nodes.map((n) => {
    const lines = n.lines || (n.text ? String(n.text).split('\n') : [n.id])
    return {
      id: n.id,
      lines,
      w: Math.max(MIN_NODE_W, ...lines.map((l) => measure(l) + PAD_X * 2)),
      h: PAD_Y * 2 + lines.length * LINE_H
    }
  })
  const byId = new Map(sized.map((n) => [n.id, n]))

  // 2. 自动分层（BFS）。用邻接表 + 入度，忽略回边，兼容线性链与分叉。
  const adj = new Map(sized.map((n) => [n.id, []]))
  const indeg = new Map(sized.map((n) => [n.id, 0]))
  for (const e of edges) {
    if (!byId.has(e.from) || !byId.has(e.to) || e.from === e.to) continue
    adj.get(e.from).push(e.to)
    indeg.set(e.to, indeg.get(e.to) + 1)
  }
  const depth = new Map()
  let frontier = sized.filter((n) => indeg.get(n.id) === 0).map((n) => n.id)
  if (!frontier.length) frontier = [sized[0].id]
  frontier.forEach((id) => depth.set(id, 0))
  let guard = 0
  while (frontier.length && guard++ < 100) {
    const next = []
    for (const id of frontier) {
      for (const to of adj.get(id)) {
        const want = (depth.get(id) ?? 0) + 1
        if (depth.has(to) && depth.get(to) >= want) continue
        depth.set(to, want)
        next.push(to)
      }
    }
    frontier = [...new Set(next)]
  }
  const maxDepth = Math.max(...depth.values(), 0)
  sized.forEach((n) => { if (!depth.has(n.id)) depth.set(n.id, maxDepth + 1) })

  // 3. 布局：同层横排、层间竖排，整层居中
  const levels = new Map()
  sized.forEach((n) => {
    const d = depth.get(n.id)
    if (!levels.has(d)) levels.set(d, [])
    levels.get(d).push(n)
  })
  const sortedLevels = [...levels.keys()].sort((a, b) => a - b)
  const levelW = sortedLevels.map((d) => {
    const ns = levels.get(d)
    return ns.reduce((s, n) => s + n.w, 0) + GAP_X * (ns.length - 1)
  })
  const totalW = Math.max(...levelW)
  const svgW = totalW + MARGIN * 2

  const pos = new Map()
  let y = MARGIN
  sortedLevels.forEach((d, li) => {
    const ns = levels.get(d)
    let x = MARGIN + (totalW - levelW[li]) / 2
    for (const n of ns) {
      pos.set(n.id, { x, y, w: n.w, h: n.h, cx: x + n.w / 2 })
      x += n.w + GAP_X
    }
    y += Math.max(...ns.map((n) => n.h))
    if (li < sortedLevels.length - 1) y += GAP_Y
  })
  const svgH = y + MARGIN

  // 4. 连线：底部 → 顶部，标签放连线中点，带深色底避免与线重叠看不清
  const defs = `<defs><marker id="flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="${C.edgeStroke}"/></marker></defs>`
  const edgeEls = []
  for (const e of edges) {
    const a = pos.get(e.from)
    const b = pos.get(e.to)
    if (!a || !b) continue
    const x1 = a.cx
    const y1 = a.y + a.h
    const x2 = b.cx
    const y2 = b.y
    const path = Math.abs(x1 - x2) < 1
      ? `M ${f(x1)} ${f(y1)} L ${f(x2)} ${f(y2 - 2)}`
      : `M ${f(x1)} ${f(y1)} L ${f(x1)} ${f((y1 + y2) / 2)} L ${f(x2)} ${f((y1 + y2) / 2)} L ${f(x2)} ${f(y2 - 2)}`
    edgeEls.push(`<path d="${path}" fill="none" stroke="${C.edgeStroke}" stroke-width="1.5" marker-end="url(#flow-arrow)"/>`)
    if (e.label) {
      const lw = measure(e.label) + 16
      const lx = (x1 + x2) / 2 - lw / 2
      const ly = (y1 + y2) / 2 - 10
      edgeEls.push(
        `<rect x="${f(lx)}" y="${f(ly)}" width="${f(lw)}" height="20" rx="10" fill="${C.labelFill}" stroke="${C.nodeStroke}" stroke-width="0.8"/>`,
        `<text x="${f(lx + lw / 2)}" y="${f(ly + 14)}" fill="${C.labelText}" font-size="12" text-anchor="middle" font-family="${FONT}">${esc(e.label)}</text>`
      )
    }
  }

  // 5. 节点：text 里逐行 tspan，每行独立定位，不依赖浏览器的 br 行高
  const nodeEls = sized.map((n) => {
    const p = pos.get(n.id)
    const tspans = n.lines.map((line, i) =>
      `<tspan x="${f(p.cx)}" dy="${i === 0 ? 0 : LINE_H}">${esc(line)}</tspan>`
    ).join('')
    return (
      `<g><rect x="${f(p.x)}" y="${f(p.y)}" width="${f(p.w)}" height="${f(p.h)}" rx="8" ` +
      `fill="${C.nodeFill}" stroke="${C.nodeStroke}" stroke-width="1"/>` +
      `<text x="${f(p.cx)}" y="${f(p.y + PAD_Y + 15)}" fill="${C.nodeText}" font-size="${FONT_SIZE}" ` +
      `text-anchor="middle" font-family="${FONT}">${tspans}</text></g>`
    )
  })

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${f(svgW)}" height="${f(svgH)}" viewBox="0 0 ${f(svgW)} ${f(svgH)}" role="img">${defs}${edgeEls.join('')}${nodeEls.join('')}</svg>\n`
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const [cfgPath, outPath] = process.argv.slice(2)
  if (!cfgPath || !outPath) {
    console.error('用法: node scripts/gen-flow.mjs <config.json> <output.svg>')
    process.exit(1)
  }
  const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'))
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, generateFlow(cfg))
  console.log(`已生成 ${outPath}`)
}
