import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"js/spa路由.md","filePath":"js/spa路由.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "js/spa路由.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h4 id="hash模式" tabindex="-1">Hash模式 <a class="header-anchor" href="#hash模式" aria-label="Permalink to &quot;Hash模式&quot;">​</a></h4><ul><li>更简单，兼容性更好</li><li>无法使用锚点定位</li></ul><h5 id="history模式" tabindex="-1">History模式 <a class="header-anchor" href="#history模式" aria-label="Permalink to &quot;History模式&quot;">​</a></h5><ul><li>主要使用pushState和replaceState改变url</li><li>需后端配置，ie9不兼容</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("js/spa路由.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const spa__ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  spa__ as default
};
