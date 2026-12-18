import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"css/css-modules.md","filePath":"css/css-modules.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "css/css-modules.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>通过css名称hash化的方式，避免样式冲突</p><div class="language-css vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">css</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">._23_aKvs-b8bW2Vg3fwHozO</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">  background</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">red</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">._23_aKvs-b8bW2Vg3fwHozO</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">  color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">green</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">._23_aKvs-b8bW2Vg3fwHozO</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> ._13LGdX8RMStbBE9w-t0gZ1</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">  color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">green</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">._23_aKvs-b8bW2Vg3fwHozO</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> ._13LGdX8RMStbBE9w-t0gZ1</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> .global-class-name</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">  color</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">blue</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span></code></pre></div><p>使用webpack，css-loader默认支持<code>*.module.*</code>的文件，也可通过配置正则来匹配相关样式文件</p><h5 id="global" tabindex="-1">:global <a class="header-anchor" href="#global" aria-label="Permalink to &quot;:global&quot;">​</a></h5><p>css modules，避免选择器的名称被hash</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>:global {</span></span>
<span class="line"><span>	.xxxxx{</span></span>
<span class="line"><span>		display: flex;</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>refs</p><ul><li><a href="https://github.com/css-modules/icss" target="_blank" rel="noreferrer">https://github.com/css-modules/icss</a></li><li><a href="https://github.com/css-modules/css-modules" target="_blank" rel="noreferrer">https://github.com/css-modules/css-modules</a></li><li><a href="https://github.com/webpack-contrib/css-loader#features" target="_blank" rel="noreferrer">https://github.com/webpack-contrib/css-loader#features</a></li><li><a href="https://webpack.docschina.org/loaders/css-loader/#pure-css-css-modules-and-postcss" target="_blank" rel="noreferrer">https://webpack.docschina.org/loaders/css-loader/#pure-css-css-modules-and-postcss</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("css/css-modules.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const cssModules = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  cssModules as default
};
