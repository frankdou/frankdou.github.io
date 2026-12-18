import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"技术文档收藏/前端.md","filePath":"技术文档收藏/前端.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "技术文档收藏/前端.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><ul><li><a href="https://zh.javascript.info/" target="_blank" rel="noreferrer">https://zh.javascript.info/</a></li><li><a href="https://github.com/mqyqingfeng/Blog" target="_blank" rel="noreferrer">https://github.com/mqyqingfeng/Blog</a></li><li><a href="https://github.com/hzfe/awesome-interview" target="_blank" rel="noreferrer">https://github.com/hzfe/awesome-interview</a></li><li>30s <ul><li><a href="https://www.30secondsofcode.org/" target="_blank" rel="noreferrer">https://www.30secondsofcode.org/</a></li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("技术文档收藏/前端.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
