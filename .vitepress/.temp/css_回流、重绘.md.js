import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"css/回流、重绘.md","filePath":"css/回流、重绘.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "css/回流、重绘.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>回流必定会发生重绘，重绘不一定会引发回流</p><h5 id="回流-reflow" tabindex="-1">回流（reflow） <a class="header-anchor" href="#回流-reflow" aria-label="Permalink to &quot;回流（reflow）&quot;">​</a></h5><p>DOM元素位置、尺寸等几何属性发生变化，导致重新构建渲染树，进行布局和绘制。比较耗费CPU资源和性能。</p><p>例如：</p><ul><li>添加或者删除可见的DOM元素</li><li>元素尺寸改变——边距、填充、边框、宽度和高度</li><li>内容变化，比如用户在input框中输入文字</li><li>浏览器窗口尺寸改变</li></ul><p>优化：</p><ul><li>避免频繁的DOM操作</li><li>不要把DOM操作放在动画循环中（可以使用requestAnimationFrame代替setInterval）</li><li>尽量使用class来改变样式，避免直接操作样式属性</li><li>减少使用table布局</li><li>使用DocumentFragment对DOM进行操作</li><li>图片预设宽、高</li></ul><h5 id="重绘-repaint" tabindex="-1">重绘（repaint） <a class="header-anchor" href="#重绘-repaint" aria-label="Permalink to &quot;重绘（repaint）&quot;">​</a></h5><p>DOM元素的样式属性（如颜色、字体等）发生改变，不影响布局，对元素进行重新渲染。相比回流消耗较少的CPU资源和性能。</p><p>优化</p><ul><li>避免使用CSS表达式</li><li>避免设置多层内联样式</li><li>样式批量更改</li><li>合理使用CSS继承的特性，让父元素的样式尽量包含子元素的样式</li></ul><h5 id="示例" tabindex="-1">示例 <a class="header-anchor" href="#示例" aria-label="Permalink to &quot;示例&quot;">​</a></h5><div class="language-css vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">css</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">var</span><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;"> s</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> = document</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">.body</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">.style;</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">s</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">.padding</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> = &quot;2px&quot;; // 回流</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">+</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">重绘</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">s</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">.border</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> = &quot;1px solid red&quot;; // 再一次 回流</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">+</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">重绘</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">s</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">.color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> = &quot;blue&quot;; // 再一次重绘</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">s</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">.backgroundColor</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> = &quot;</span><span style="--shiki-light:#B31D28;--shiki-light-font-style:italic;--shiki-dark:#FDAEB7;--shiki-dark-font-style:italic;">#ccc&quot;;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> // 再一次 重绘</span></span>
<span class="line"><span style="--shiki-light:#22863A;--shiki-dark:#85E89D;">s</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">.fontSize</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> = &quot;14px&quot;; // 再一次 回流</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">+</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">重绘</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">// 添加node，再一次 回流</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">+</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">重绘</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">document</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">.body</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">.appendChild(document.createTextNode(&#39;abc!&#39;));</span></span></code></pre></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("css/回流、重绘.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _____ as default
};
