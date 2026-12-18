import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"地理定位/概念.md","filePath":"地理定位/概念.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "地理定位/概念.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h4 id="地心坐标系" tabindex="-1">地心坐标系 <a class="header-anchor" href="#地心坐标系" aria-label="Permalink to &quot;地心坐标系&quot;">​</a></h4><h5 id="wgs84" tabindex="-1">WGS84 <a class="header-anchor" href="#wgs84" aria-label="Permalink to &quot;WGS84&quot;">​</a></h5><ul><li>世界上第一个统一的地心坐标系，因此也被称为<strong>大地坐标系</strong>、<strong>原始坐标系</strong></li><li>一般通过GPS记录仪记录下来的经纬度，就是基于WGS84坐标系的数据</li></ul><h5 id="gcj-02" tabindex="-1">GCJ-02 <a class="header-anchor" href="#gcj-02" aria-label="Permalink to &quot;GCJ-02&quot;">​</a></h5><ul><li><strong>火星坐标系</strong></li><li>国家测绘局（G表示Guojia国家，C表示Cehui测绘，J表示Ju局）制订的地理信息系统的坐标系统，是在WGS84经纬度的基础上执行加密算法而成</li></ul><p>tips：</p><ul><li><p>高德和Google在国内都是使用 GCJ－02 坐标系</p></li><li><p>百度使用的是在 GCJ-02 基础上再一次加密的 BD-09 坐标系</p></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("地理定位/概念.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
