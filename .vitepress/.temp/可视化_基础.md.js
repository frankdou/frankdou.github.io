import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"可视化/基础.md","filePath":"可视化/基础.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "可视化/基础.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="绘制图形的方式" tabindex="-1">绘制图形的方式 <a class="header-anchor" href="#绘制图形的方式" aria-label="Permalink to &quot;绘制图形的方式&quot;">​</a></h5><h6 id="html-css" tabindex="-1">HTML+CSS <a class="header-anchor" href="#html-css" aria-label="Permalink to &quot;HTML+CSS&quot;">​</a></h6><h6 id="svg" tabindex="-1">SVG <a class="header-anchor" href="#svg" aria-label="Permalink to &quot;SVG&quot;">​</a></h6><p>svg 本质上是 Dom，是一种具有特殊属性的 Dom，Dom的优势和缺点它都具备</p><h6 id="canvas-api" tabindex="-1">Canvas API <a class="header-anchor" href="#canvas-api" aria-label="Permalink to &quot;Canvas API&quot;">​</a></h6><ul><li>Canvas2D</li><li>WebGL <ul><li>WebGL 利用了 GPU 并行处理的特性，这让它在处理大量数据展现的时候，性能大大优于前 3 种绘图方式</li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("可视化/基础.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
