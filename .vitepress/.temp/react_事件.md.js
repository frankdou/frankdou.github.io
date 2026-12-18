import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"react/事件.md","filePath":"react/事件.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "react/事件.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>由于虚拟 DOM 的存在，在React 中即使绑定一个事件到原生的 DOM 节点，事件也并不是绑定在对应的节点上，而是所有的事件都绑定在根节点上。然后由 React 统一监听和管理，获取事件后再分发到具体的虚拟 DOM 节点上。</p><p>React 17之前</p><ul><li>在document上 React 17开始</li><li>在整个APP上的根节点上</li></ul><p>原因</p><ul><li>虛拟DOMrender的时候，DOM 很可能还没有真实地render到页面上，所以无法绑定事件</li><li>React可以屏蔽底层事件的细节，避免浏览器的兼容性问题</li><li>对于ReactNative这种不是通过浏览器render的运行时，也能提供一致的APl</li></ul><p>原理</p><ul><li>事件冒泡机制 <ul><li>在浏览器的原生机制中，事件会从被触发的节点往父节点冒泡，然后沿着整个路径一直到根节点，所以根节点可以收到所有的事件，这也称之为浏览器事件的冒泡模型</li></ul></li><li>无论事件在哪个节点被触发，React都可以通过事件的srCElement 这个属性，知道它是从哪个节点开始发出的</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("react/事件.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
