import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"可视化/echarts-tips.md","filePath":"可视化/echarts-tips.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "可视化/echarts-tips.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="null值过多-不能显示单点" tabindex="-1">null值过多，不能显示单点 <a class="header-anchor" href="#null值过多-不能显示单点" aria-label="Permalink to &quot;null值过多，不能显示单点&quot;">​</a></h5><ul><li>设置showAllSymbol为true</li><li>设置showAllSymbol之后，很多点大小默认为2，导致页面一连串的点。不美观</li><li>手动设置symbolSize:1,这样看起来像是一条线</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("可视化/echarts-tips.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const echartsTips = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  echartsTips as default
};
