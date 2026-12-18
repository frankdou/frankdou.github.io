import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"测试/APP测试.md","filePath":"测试/APP测试.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "测试/APP测试.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>e2e</p><ul><li><p><a href="https://github.com/appium/appium" target="_blank" rel="noreferrer">https://github.com/appium/appium</a></p></li><li><p><a href="https://github.com/wix/detox" target="_blank" rel="noreferrer">https://github.com/wix/detox</a></p></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("测试/APP测试.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const APP__ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  APP__ as default
};
