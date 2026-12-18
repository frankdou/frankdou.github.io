import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"编译工具/其他编译工具.md","filePath":"编译工具/其他编译工具.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "编译工具/其他编译工具.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h6 id="评测" tabindex="-1">评测 <a class="header-anchor" href="#评测" aria-label="Permalink to &quot;评测&quot;">​</a></h6><p><a href="https://bundlers.tooling.report" target="_blank" rel="noreferrer">https://bundlers.tooling.report</a></p><h6 id="microbundle" tabindex="-1">microbundle <a class="header-anchor" href="#microbundle" aria-label="Permalink to &quot;microbundle&quot;">​</a></h6><p>基于rollup的，零配置组建打包工具</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("编译工具/其他编译工具.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ______ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ______ as default
};
