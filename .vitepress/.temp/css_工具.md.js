import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"css/工具.md","filePath":"css/工具.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "css/工具.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="tailwindcss" tabindex="-1">tailwindcss <a class="header-anchor" href="#tailwindcss" aria-label="Permalink to &quot;tailwindcss&quot;">​</a></h5><ul><li>换肤 <ul><li><a href="https://github.com/jnsahaj/tweakcn" target="_blank" rel="noreferrer">https://github.com/jnsahaj/tweakcn</a></li></ul></li></ul><h5 id="windicss" tabindex="-1">windicss <a class="header-anchor" href="#windicss" aria-label="Permalink to &quot;windicss&quot;">​</a></h5><ul><li>类似tailwind，编译速度更快 <ul><li><a href="https://github.com/windicss/windicss" target="_blank" rel="noreferrer">https://github.com/windicss/windicss</a></li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("css/工具.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
