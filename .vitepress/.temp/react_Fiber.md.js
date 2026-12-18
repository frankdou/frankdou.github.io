import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"react/Fiber.md","filePath":"react/Fiber.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "react/Fiber.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>React Fiber是渲染引擎的重写，旨在提高React应用程序的性能和体验。</p><p>在之前的版本中，React使用堆栈算法从上到下递归地构建和更新DOM元素。然而，这个算法在执行大型应用程序时可能会占用大量的浏览器计算资源，从而导致卡顿和性能问题</p><h5 id="协作式调度" tabindex="-1">协作式调度 <a class="header-anchor" href="#协作式调度" aria-label="Permalink to &quot;协作式调度&quot;">​</a></h5><ul><li>该算法将渲染优先级作为关键因素 <ul><li>根据渲染优先级动态重新排序组件树的渲染顺序，从而优先渲染出重要的组件内容，减少UI线程的阻塞</li></ul></li><li>可以在渲染并提交到DOM之前，暂停正在进行的任务并优先处理优先级更高的任务，避免了全局锁定</li><li>将渲染和调和（reconciliation）工作分为小的可中断的任务单元，每个任务单元都有一个优先级，用于帮助React确定哪些任务应该首先被处理 <ul><li>紧急任务（Immediate Priority） <ul><li>由React触发，用于紧急的更新，例如用户输入</li></ul></li><li>批处理更新（Batched Updates） <ul><li>将多个更新一起处理来改善性能时使用的</li></ul></li><li>普通更新（Interactive Updates） <ul><li>用于处理交互事件（例如点击）或组件更新时触发</li></ul></li><li>延迟更新（Deferred Updates） <ul><li>在空闲时间内执行，用于处理一些不紧急的更新</li></ul></li></ul></li></ul><h5 id="reconciliation" tabindex="-1">reconciliation <a class="header-anchor" href="#reconciliation" aria-label="Permalink to &quot;reconciliation&quot;">​</a></h5><p>在react16之后，为了优化性能，会先把vdom转换成fiber(树转换成链表)，然后再渲染</p><p>ref:</p><ul><li><a href="https://claudiopro.github.io/react-fiber-vs-stack-demo/fiber.html" target="_blank" rel="noreferrer">https://claudiopro.github.io/react-fiber-vs-stack-demo/fiber.html</a></li><li><a href="https://claudiopro.github.io/react-fiber-vs-stack-demo/stack.html" target="_blank" rel="noreferrer">https://claudiopro.github.io/react-fiber-vs-stack-demo/stack.html</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("react/Fiber.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Fiber = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  Fiber as default
};
