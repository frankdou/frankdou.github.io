import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"代码片段/3d轮播.md","filePath":"代码片段/3d轮播.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "代码片段/3d轮播.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><ul><li><a href="https://codesandbox.io/s/reie4?file=/index.html" target="_blank" rel="noreferrer">https://codesandbox.io/s/reie4?file=/index.html</a></li><li><a href="https://codepen.io/devilskitchen/embed/jkdgK?default-tab=result" target="_blank" rel="noreferrer">https://codepen.io/devilskitchen/embed/jkdgK?default-tab=result</a></li><li><a href="https://webdesign-flash.ro/p/s3dcov/" target="_blank" rel="noreferrer">https://webdesign-flash.ro/p/s3dcov/</a></li><li><a href="https://codepen.io/desandro/pen/wjeBpp" target="_blank" rel="noreferrer">https://codepen.io/desandro/pen/wjeBpp</a></li><li><a href="https://codepen.io/WillyW/embed/wZebow?default-tab=result&amp;theme-id=dark" target="_blank" rel="noreferrer">https://codepen.io/WillyW/embed/wZebow?default-tab=result&amp;theme-id=dark</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("代码片段/3d轮播.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _3d__ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _3d__ as default
};
