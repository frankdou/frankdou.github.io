import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"mac/浏览器书签恢复.md","filePath":"mac/浏览器书签恢复.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "mac/浏览器书签恢复.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="使用timemachine恢复bookmark相关文件" tabindex="-1">使用timemachine恢复bookmark相关文件 <a class="header-anchor" href="#使用timemachine恢复bookmark相关文件" aria-label="Permalink to &quot;使用timemachine恢复bookmark相关文件&quot;">​</a></h5><ul><li>Edge</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>/Users/{用户名}/Library/Application Support/Microsoft Edge/Default</span></span></code></pre></div><ul><li>Chrome</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>/Users/{用户名}/Library/Application Support/Google/Chrome/Default</span></span></code></pre></div><h5 id="清空收藏夹" tabindex="-1">清空收藏夹 <a class="header-anchor" href="#清空收藏夹" aria-label="Permalink to &quot;清空收藏夹&quot;">​</a></h5><ul><li>关闭同步？</li></ul><h5 id="替换文件" tabindex="-1">替换文件 <a class="header-anchor" href="#替换文件" aria-label="Permalink to &quot;替换文件&quot;">​</a></h5><h5 id="重启浏览器" tabindex="-1">重启浏览器 <a class="header-anchor" href="#重启浏览器" aria-label="Permalink to &quot;重启浏览器&quot;">​</a></h5></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("mac/浏览器书签恢复.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _______ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _______ as default
};
