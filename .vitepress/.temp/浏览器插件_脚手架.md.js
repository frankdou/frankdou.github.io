import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"浏览器插件/脚手架.md","filePath":"浏览器插件/脚手架.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "浏览器插件/脚手架.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="脚手架" tabindex="-1">脚手架 <a class="header-anchor" href="#脚手架" aria-label="Permalink to &quot;脚手架&quot;">​</a></h5><p><a href="https://github.com/antfu/vitesse-webext" target="_blank" rel="noreferrer">https://github.com/antfu/vitesse-webext</a></p><p><a href="https://github.com/dutiyesh/chrome-extension-cli" target="_blank" rel="noreferrer">https://github.com/dutiyesh/chrome-extension-cli</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("浏览器插件/脚手架.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ___ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ___ as default
};
