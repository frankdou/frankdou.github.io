import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"编译工具/webpack/文件变化监听.md","filePath":"编译工具/webpack/文件变化监听.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "编译工具/webpack/文件变化监听.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="node-modules文件变化监听" tabindex="-1">node_modules文件变化监听 <a class="header-anchor" href="#node-modules文件变化监听" aria-label="Permalink to &quot;node_modules文件变化监听&quot;">​</a></h5><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>watchOptions: {</span></span>
<span class="line"><span>	ignored: [</span></span>
<span class="line"><span>		&#39;node_modules&#39;,</span></span>
<span class="line"><span>		&#39;!node_modules/模块名/**&#39;,</span></span>
<span class="line"><span>	],</span></span>
<span class="line"><span>}</span></span></code></pre></div><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>devServer: {</span></span>
<span class="line"><span>	watchFiles: [&#39;node_modules/模块名/**/*&#39;],</span></span>
<span class="line"><span>}</span></span></code></pre></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("编译工具/webpack/文件变化监听.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ______ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ______ as default
};
