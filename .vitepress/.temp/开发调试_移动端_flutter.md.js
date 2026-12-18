import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/移动端/flutter.md","filePath":"开发调试/移动端/flutter.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/移动端/flutter.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="mxflutter" tabindex="-1">mxflutter <a class="header-anchor" href="#mxflutter" aria-label="Permalink to &quot;mxflutter&quot;">​</a></h5><ul><li><a href="https://github.com/tencent/mxflutter" target="_blank" rel="noreferrer">https://github.com/tencent/mxflutter</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/移动端/flutter.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const flutter = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  flutter as default
};
