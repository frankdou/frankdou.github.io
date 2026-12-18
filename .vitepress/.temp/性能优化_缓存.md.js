import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"性能优化/缓存.md","filePath":"性能优化/缓存.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "性能优化/缓存.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="cookie" tabindex="-1">cookie <a class="header-anchor" href="#cookie" aria-label="Permalink to &quot;cookie&quot;">​</a></h5><ul><li>个性化设置</li><li>会话管理 <ul><li>购物车等</li></ul></li><li>行为记录</li></ul><h5 id="sessionstorage" tabindex="-1">sessionStorage <a class="header-anchor" href="#sessionstorage" aria-label="Permalink to &quot;sessionStorage&quot;">​</a></h5><ul><li>页面数据共享</li></ul><h5 id="localstorage" tabindex="-1">localStorage <a class="header-anchor" href="#localstorage" aria-label="Permalink to &quot;localStorage&quot;">​</a></h5><ul><li>不常变更的api数据</li><li>静态内容</li></ul><h5 id="indexeddb" tabindex="-1">indexedDB <a class="header-anchor" href="#indexeddb" aria-label="Permalink to &quot;indexedDB&quot;">​</a></h5><ul><li>客户端大数据存储</li><li>弱网使用</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("性能优化/缓存.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
