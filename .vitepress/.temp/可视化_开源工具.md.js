import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"可视化/开源工具.md","filePath":"可视化/开源工具.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "可视化/开源工具.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><ul><li>图表库 <ul><li>ECharts</li><li>Antv</li></ul></li><li>GIS地理库 <ul><li>Mapbox</li><li>Leaflet</li><li>Deck.gl</li><li>CesiumJS <ul><li><a href="https://cesium.com/" target="_blank" rel="noreferrer">https://cesium.com/</a></li></ul></li><li>3DTilesRendererJS <ul><li><a href="https://github.com/NASA-AMMOS/3DTilesRendererJS" target="_blank" rel="noreferrer">https://github.com/NASA-AMMOS/3DTilesRendererJS</a></li></ul></li></ul></li><li>渲染库 <ul><li>ThreeJS</li><li>BabylonJS</li></ul></li><li>数据驱动框架 <ul><li>D3.js <ul><li>更专注于处理数据的组织形式</li></ul></li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("可视化/开源工具.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
