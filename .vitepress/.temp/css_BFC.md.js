import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"css/BFC.md","filePath":"css/BFC.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "css/BFC.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>Block formatting context</p><p>BFC是“块级格式化上下文”的缩写。具有 BFC 特性的元素可以看作是一个独立的容器，容器里面的元素不会在布局上影响到外部元素。 例如浮动元素不会溢出到BFC区域之外，避免了元素重叠的问题。 BFC有多种形成方式，主要包括根元素、浮动元素、绝对定位元素等。</p><p>以下情况下会触发BFC</p><ul><li>根元素 <ul><li>在HTML中，<code>&lt;html&gt;</code>元素和包含根元素的父元素都是BFC容器</li></ul></li><li>float属性不为none</li><li>position属性值为absolute或fixed <ul><li>绝对定位元素和固定定位元素不在文档的普通流中，所以它们自然形成BFC</li></ul></li><li>overflow属性值不为visible <ul><li>该属性值为auto、scroll等，它们可以用来让元素变成BFC容器，导致元素的内容在BFC中布局，而不会与其它元素重叠</li></ul></li><li>display属性值为table-cell/inline-block/inline-flex/inline-grid</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("css/BFC.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const BFC = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  BFC as default
};
