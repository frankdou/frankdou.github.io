import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"npm/模块加载机制.md","filePath":"npm/模块加载机制.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "npm/模块加载机制.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h4 id="加载文件" tabindex="-1">加载文件 <a class="header-anchor" href="#加载文件" aria-label="Permalink to &quot;加载文件&quot;">​</a></h4><blockquote><p>以 <code>&#39;/&#39;</code>、<code>&#39;../&#39;</code> 或 <code>&#39;./&#39;</code> 开头(绝对路径、相对路径)</p></blockquote><ol><li>如果没有后缀名，会依次按照 <code>.js</code>、 <code>.json</code>、 <code>.node</code> 进行扩展名补足尝试</li><li>加载过程中，发现是目录，会当做一个包来处理 <ul><li>尝试读取package.json <ul><li>有 <ul><li>读取main字段 <ul><li>有无扩展名，进行步骤1</li></ul></li></ul></li><li>无 <ul><li>使用index文件名（默认） <ul><li>有无扩展名，进行步骤1</li></ul></li></ul></li></ul></li></ul></li></ol><h4 id="加载模块" tabindex="-1">加载模块 <a class="header-anchor" href="#加载模块" aria-label="Permalink to &quot;加载模块&quot;">​</a></h4><blockquote><p>不以 <code>&#39;/&#39;</code>、<code>&#39;../&#39;</code> 或 <code>&#39;./&#39;</code> 开头</p></blockquote><ol><li>如果是内置模块（http, fs, path 等）, 直接返回内置模块，不再执行 <ul><li>启动时，部分内置模块已经加载到了内存中 <ul><li>省去了路径分析、文件定位、磁盘io</li></ul></li></ul></li><li>从当前模块的父目录开始，尝试从它的 <code>node_modules</code> 目录里加载模块</li><li>如果还是没有找到，则移动到再上一层父目录，直到文件系统的根目录</li></ol><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>在 &#39;/home/ry/projects/foo.js&#39; 文件里调用了 require(&#39;bar.js&#39;)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>/home/ry/projects/node_modules/bar.js</span></span>
<span class="line"><span>/home/ry/node_modules/bar.js</span></span>
<span class="line"><span>/home/node_modules/bar.js</span></span>
<span class="line"><span>/node_modules/bar.js</span></span></code></pre></div><p>Ref:</p><p><a href="http://nodejs.cn/api/modules.html#modules_loading_from_node_modules_folders" target="_blank" rel="noreferrer">http://nodejs.cn/api/modules.html#modules_loading_from_node_modules_folders</a></p><p><a href="https://juejin.cn/post/6844903957752463374" target="_blank" rel="noreferrer">https://juejin.cn/post/6844903957752463374</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("npm/模块加载机制.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ______ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ______ as default
};
