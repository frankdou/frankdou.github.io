import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"设计模式/外观模式.md","filePath":"设计模式/外观模式.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "设计模式/外观模式.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>外观模式（Facade Pattern） 通过隐藏复杂性，使其易于使用和理解。 通过提供更高级的统一接口，减少系统之间的直接耦合，简化使用成本</p><h5 id="jquery" tabindex="-1">jquery <a class="header-anchor" href="#jquery" aria-label="Permalink to &quot;jquery&quot;">​</a></h5><p>屏蔽不同浏览器的兼容问题</p><h5 id="axios" tabindex="-1">axios <a class="header-anchor" href="#axios" aria-label="Permalink to &quot;axios&quot;">​</a></h5><h4 id="浏览器、node都能使用" tabindex="-1">浏览器、node都能使用 <a class="header-anchor" href="#浏览器、node都能使用" aria-label="Permalink to &quot;浏览器、node都能使用&quot;">​</a></h4></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("设计模式/外观模式.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
