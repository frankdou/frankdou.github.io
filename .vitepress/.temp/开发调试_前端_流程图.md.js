import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/前端/流程图.md","filePath":"开发调试/前端/流程图.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/前端/流程图.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><ul><li>mxGraph <ul><li>draw.io、process on均使用此开发</li></ul></li><li>LogicFlow滴滴 <ul><li><a href="https://github.com/didi/LogicFlow" target="_blank" rel="noreferrer">https://github.com/didi/LogicFlow</a></li></ul></li><li>reactflow <ul><li><a href="https://reactflow.dev/" target="_blank" rel="noreferrer">https://reactflow.dev/</a></li></ul></li><li>阿里云 <ul><li>停止维护</li><li><a href="https://github.com/alibaba/butterfly/tree/master" target="_blank" rel="noreferrer">https://github.com/alibaba/butterfly/tree/master</a></li></ul></li><li>jsplumb <ul><li>收费</li></ul></li><li>eagle-flow <ul><li>半开源</li><li><a href="https://www.bpmport.com/products" target="_blank" rel="noreferrer">https://www.bpmport.com/products</a></li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/前端/流程图.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ___ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ___ as default
};
