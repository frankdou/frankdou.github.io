import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"typescript/资料.md","filePath":"typescript/资料.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "typescript/资料.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>阮一峰 typescript <a href="https://github.com/wangdoc/typescript-tutorial" target="_blank" rel="noreferrer">https://github.com/wangdoc/typescript-tutorial</a></p><p>type-challenges <a href="https://github.com/type-challenges/type-challenges/tree/main" target="_blank" rel="noreferrer">https://github.com/type-challenges/type-challenges/tree/main</a></p><h4 id="libs" tabindex="-1">libs <a class="header-anchor" href="#libs" aria-label="Permalink to &quot;libs&quot;">​</a></h4><p>数据校验 <a href="https://github.com/typestack/class-validator" target="_blank" rel="noreferrer">https://github.com/typestack/class-validator</a></p><p>对象转换至实例 <a href="https://github.com/typestack/class-transformer" target="_blank" rel="noreferrer">https://github.com/typestack/class-transformer</a></p><p>类型合集 <a href="https://github.com/sindresorhus/type-fest" target="_blank" rel="noreferrer">https://github.com/sindresorhus/type-fest</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("typescript/资料.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
