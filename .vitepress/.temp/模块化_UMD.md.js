import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"模块化/UMD.md","filePath":"模块化/UMD.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "模块化/UMD.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>UMD（Universal Module Definition）代表通用模块定义，旨在允许模块在多种环境中使用，从而实现在不同的环境中使用统一的代码。</p><ul><li>原理 <ul><li>先判断是否支持 AMD（define 是否存在），存在则使用 AMD 方式加载模块</li><li>再判断是否支持 CommonJS 模块格式（exports 是否存在），存在则使用 CommonJS 模块格式</li><li>前两个都不存在，则将模块作为全局变量暴露给外部使用（window 或 global）</li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("模块化/UMD.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const UMD = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  UMD as default
};
