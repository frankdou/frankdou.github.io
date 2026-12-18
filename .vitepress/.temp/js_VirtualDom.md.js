import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"js/VirtualDom.md","filePath":"js/VirtualDom.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "js/VirtualDom.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>通过JS模拟DOM，对比新旧两个JS对象的最小差异实现局部更新DOM，减少dom操作，提高渲染性能</p><ul><li>将组件渲染为虚拟DOM <ul><li>包含该节点在DOM树上的位置、属性、子节点等信息</li></ul></li><li>状态发生变化 <ul><li>更新虚拟DOM树，通过比较前后两个虚拟DOM树的变化，确定需要更新的部分</li></ul></li><li>DOM Diff过程：将需要更新的部分应用到实际的DOM树上 <ul><li>如果需要，还可以通过批处理（batching）将多个DOM操作合并为一个操作，从而减少更新频率</li></ul></li></ul><p>ref： <a href="https://github.com/snabbdom/snabbdom" target="_blank" rel="noreferrer">https://github.com/snabbdom/snabbdom</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("js/VirtualDom.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const VirtualDom = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  VirtualDom as default
};
