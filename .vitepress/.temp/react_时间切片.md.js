import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"react/时间切片.md","filePath":"react/时间切片.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "react/时间切片.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h4 id="核心思想" tabindex="-1">核心思想 <a class="header-anchor" href="#核心思想" aria-label="Permalink to &quot;核心思想&quot;">​</a></h4><p>复杂操作（大型组件的同步渲染），可能导致⻓时间阻塞主线程，会带来不好的用户体验，“卡顿”等。</p><p>把一个耗时长的任务分成很多小片，不是一趟全部执行完，把更新过程碎片化，执行非阻塞渲染，且基于优先级执行更新操作</p><p>如果任务不能在50毫秒内执行完，为了不阻塞主线程，应该停止执行当前任务，使浏览器可以处理其他任务，随后再继续执行</p><h4 id="为什么不直接使用requestidlecallback" tabindex="-1">为什么不直接使用requestIdleCallback？ <a class="header-anchor" href="#为什么不直接使用requestidlecallback" aria-label="Permalink to &quot;为什么不直接使用requestIdleCallback？&quot;">​</a></h4><ul><li>执行频率不足以实现流畅的UI呈现</li><li>需要执行过程可被中断</li></ul><p>ref:</p><p><a href="https://segmentfault.com/a/1190000022759213" target="_blank" rel="noreferrer">https://segmentfault.com/a/1190000022759213</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("react/时间切片.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
