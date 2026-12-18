import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"技术文档收藏/Nodejs.md","filePath":"技术文档收藏/Nodejs.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "技术文档收藏/Nodejs.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><ul><li><a href="https://github.com/pirple/The-NodeJS-Master-Class" target="_blank" rel="noreferrer">https://github.com/pirple/The-NodeJS-Master-Class</a></li><li><a href="https://github.com/i5ting/How-to-learn-node-correctly" target="_blank" rel="noreferrer">https://github.com/i5ting/How-to-learn-node-correctly</a></li><li>Node.js 调试指南 <ul><li><a href="https://github.com/nswbmw/node-in-debugging" target="_blank" rel="noreferrer">https://github.com/nswbmw/node-in-debugging</a></li></ul></li><li>最佳实践 <ul><li><a href="https://github.com/goldbergyoni/nodebestpractices" target="_blank" rel="noreferrer">https://github.com/goldbergyoni/nodebestpractices</a></li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("技术文档收藏/Nodejs.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Nodejs = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  Nodejs as default
};
