import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"设计模式/工厂模式.md","filePath":"设计模式/工厂模式.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "设计模式/工厂模式.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>工厂模式（Factory Pattern） 通过将创建对象的过程封装在工厂类中，使客户端代码从具体类的实现中解耦，根据传入的参数不同返回不同的实例</p><h5 id="应用场景" tabindex="-1">应用场景 <a class="header-anchor" href="#应用场景" aria-label="Permalink to &quot;应用场景&quot;">​</a></h5><ul><li>ui组件等</li></ul><p>refs： <a href="https://refactoringguru.cn/design-patterns/factory-method" target="_blank" rel="noreferrer">https://refactoringguru.cn/design-patterns/factory-method</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("设计模式/工厂模式.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
