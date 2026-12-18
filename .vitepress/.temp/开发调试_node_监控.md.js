import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/node/监控.md","filePath":"开发调试/node/监控.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/node/监控.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="easy-monitor" tabindex="-1">Easy-Monitor <a class="header-anchor" href="#easy-monitor" aria-label="Permalink to &quot;Easy-Monitor&quot;">​</a></h5><p>企业级 Node.js 应用性能监控与线上故障定位解决方案</p><p><a href="https://github.com/hyj1991/easy-monitor" target="_blank" rel="noreferrer">https://github.com/hyj1991/easy-monitor</a></p><h5 id="signoz" tabindex="-1">signoz <a class="header-anchor" href="#signoz" aria-label="Permalink to &quot;signoz&quot;">​</a></h5><p>MIT开源，APM</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/node/监控.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
