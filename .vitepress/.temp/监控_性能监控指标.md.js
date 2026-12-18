import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"监控/性能监控指标.md","filePath":"监控/性能监控指标.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "监控/性能监控指标.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="核心指标" tabindex="-1">核心指标 <a class="header-anchor" href="#核心指标" aria-label="Permalink to &quot;核心指标&quot;">​</a></h5><ul><li><p>LCP</p><ul><li>Largest Contentful Paint</li><li>可视区域“内容”最大的可见元素开始出现在页面上的时间点</li><li>标记页面加载时间轴中页面的主要内容可能已加载的时间点，快速的LCP有助于向用户保证页面是有用的</li><li>指标建议页面首次加载要在 2.5s 内完成</li></ul></li><li><p>FID</p><ul><li>First Input Delay</li><li>第一次输入延迟</li><li>FID测量从用户第一次与页面交互，低FID有助于确保页面可用</li><li>交互时间建议在 100ms 或以内</li></ul></li><li><p>CLS</p><ul><li>Cumulative Layout Shift</li><li>累计布局偏移</li><li>测量视觉稳定性</li><li>为了提供良好的用户体验，应该维持 CLS 在 0.1 或以内</li></ul></li></ul><h5 id="其他指标" tabindex="-1">其他指标 <a class="header-anchor" href="#其他指标" aria-label="Permalink to &quot;其他指标&quot;">​</a></h5><ul><li><p>FCP</p><ul><li>First Contentful Paint</li><li>最大内容绘制</li><li>测量页面开始加载到某一块内容显示在页面上的时间</li></ul></li><li><p>TTI</p><ul><li>Time to Interactive</li><li>测量从页面加载到可视化呈现、页面初始化脚本已经加载，并且可以可靠地快速响应用户的时间</li></ul></li><li><p>DCL</p><ul><li>DOMContentLoaded</li><li>表示HTML加载完成事件</li></ul></li><li><p>L</p><ul><li>onLoad</li><li>表示页面所有资源加载完成事件</li></ul></li><li><p>FP</p><ul><li>First Paint</li><li>页面在导航后首次呈现出不同于导航前内容的时间点</li></ul></li><li><p>FMP</p><ul><li>First Meaningful Paint</li><li>首次绘制页面“主要内容”的时间点</li></ul></li><li><p>TBT</p><ul><li>Total Blocking Time</li><li>表示从 FCP 到 TTI 之间，这个时间内主线程被阻塞无法响应用户输入</li></ul></li></ul><p>ref：</p><p><a href="https://web.dev/vitals-tools/" target="_blank" rel="noreferrer">https://web.dev/vitals-tools/</a></p><p><a href="https://mp.weixin.qq.com/s/RCJftzmhQbc-b89pU5d32w" target="_blank" rel="noreferrer">https://mp.weixin.qq.com/s/RCJftzmhQbc-b89pU5d32w</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("监控/性能监控指标.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ______ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ______ as default
};
