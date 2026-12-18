import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"安全/Clickjacking.md","filePath":"安全/Clickjacking.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "安全/Clickjacking.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>点击劫持（ClickJacking）是一种视觉上的欺骗手段，攻击者通过使用一个透明的iframe，覆盖在一个网页上，然后诱使用户在该页面上进行操作，通过调整iframe页面的位置，可以使得伪造的页面恰好和iframe里受害页面里一些功能重合（按钮），以达到窃取用户信息或者劫持用户操作的目的</p><h5 id="防护策略" tabindex="-1">防护策略 <a class="header-anchor" href="#防护策略" aria-label="Permalink to &quot;防护策略&quot;">​</a></h5><ul><li>X-Frame-Options <ul><li>DENY <ul><li>不允许通过 iframe 的方式展示</li></ul></li><li>SAMEORIGIN <ul><li>可以在相同域名下通过 iframe 的方式展示</li></ul></li><li>ALLOW-FROM <ul><li>可以在指定来源的 iframe中展示</li></ul></li></ul></li><li>使用iframe的sandbox属性，判断当前页面是否被其他页面嵌套 <ul><li><a href="https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/iframe#attr-sandbox" target="_blank" rel="noreferrer">https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/iframe#attr-sandbox</a></li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("安全/Clickjacking.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Clickjacking = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  Clickjacking as default
};
