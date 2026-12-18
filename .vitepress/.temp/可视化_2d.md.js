import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"可视化/2d.md","filePath":"可视化/2d.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "可视化/2d.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h4 id="fabric" tabindex="-1">fabric <a class="header-anchor" href="#fabric" aria-label="Permalink to &quot;fabric&quot;">​</a></h4><h5 id="优点" tabindex="-1">优点 <a class="header-anchor" href="#优点" aria-label="Permalink to &quot;优点&quot;">​</a></h5><ul><li>老牌，星多，常用功能（放大、缩小、拖拽）都已经封装好了</li><li>支持Canvas、SVG互转</li></ul><h5 id="缺点" tabindex="-1">缺点 <a class="header-anchor" href="#缺点" aria-label="Permalink to &quot;缺点&quot;">​</a></h5><ul><li>使用ES 5开发，不能很好的支持TS，开发效率会有影响</li><li>代码包的大小偏大</li></ul><h4 id="konva" tabindex="-1">konva <a class="header-anchor" href="#konva" aria-label="Permalink to &quot;konva&quot;">​</a></h4><h5 id="优点-1" tabindex="-1">优点 <a class="header-anchor" href="#优点-1" aria-label="Permalink to &quot;优点&quot;">​</a></h5><ul><li>TS原生支持</li><li>Konva 有一定的嵌套结构，类似 DOM 结构：Stage -&gt; Layer -&gt; Group -&gt; Shape，</li><li>API 封装简洁易懂</li><li>代码包较小</li><li>移动端手势事件支持</li><li>控制点的自定义样式和事件可以轻松实现</li><li><strong>SpreadSheet Grid基于此开发</strong></li></ul><h5 id="缺点-1" tabindex="-1">缺点 <a class="header-anchor" href="#缺点-1" aria-label="Permalink to &quot;缺点&quot;">​</a></h5><ul><li>后起之秀，周边生态还比较薄弱</li></ul><h5 id="周边生态" tabindex="-1">周边生态 <a class="header-anchor" href="#周边生态" aria-label="Permalink to &quot;周边生态&quot;">​</a></h5><ul><li>react-konva</li></ul><h4 id="paper-js" tabindex="-1">paper.js <a class="header-anchor" href="#paper-js" aria-label="Permalink to &quot;paper.js&quot;">​</a></h4><ul><li>即时设计在使用</li></ul><h4 id="antv" tabindex="-1">antv <a class="header-anchor" href="#antv" aria-label="Permalink to &quot;antv&quot;">​</a></h4><ul><li>蚂蚁金服</li></ul><h4 id="zrender" tabindex="-1">zrender <a class="header-anchor" href="#zrender" aria-label="Permalink to &quot;zrender&quot;">​</a></h4><ul><li>echarts基于此开发</li></ul><h4 id="wavesurfer" tabindex="-1">wavesurfer <a class="header-anchor" href="#wavesurfer" aria-label="Permalink to &quot;wavesurfer&quot;">​</a></h4><ul><li>声波图谱效果</li></ul><p>ref：</p><ul><li><a href="https://www.zhihu.com/question/402279606" target="_blank" rel="noreferrer">https://www.zhihu.com/question/402279606</a></li><li><a href="https://zhuanlan.zhihu.com/p/419008773" target="_blank" rel="noreferrer">https://zhuanlan.zhihu.com/p/419008773</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("可视化/2d.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _2d = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _2d as default
};
