import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/通用/消息队列.md","filePath":"开发调试/通用/消息队列.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/通用/消息队列.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="pulsar" tabindex="-1">pulsar <a class="header-anchor" href="#pulsar" aria-label="Permalink to &quot;pulsar&quot;">​</a></h5><p>下一代云原生分布式消息流平台</p><p>高吞吐、存算分离、强一致性</p><p><a href="https://github.com/apache/pulsar" target="_blank" rel="noreferrer">https://github.com/apache/pulsar</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/通用/消息队列.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
