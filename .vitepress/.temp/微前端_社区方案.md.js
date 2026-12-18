import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"微前端/社区方案.md","filePath":"微前端/社区方案.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "微前端/社区方案.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="portal" tabindex="-1">portal <a class="header-anchor" href="#portal" aria-label="Permalink to &quot;portal&quot;">​</a></h5><ul><li><p>原生、iframe的替代品</p></li><li><p><a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/portal" target="_blank" rel="noreferrer">https://developer.mozilla.org/en-US/docs/Web/HTML/Element/portal</a></p></li></ul><h5 id="qiankun" tabindex="-1">qiankun <a class="header-anchor" href="#qiankun" aria-label="Permalink to &quot;qiankun&quot;">​</a></h5><ul><li>阿里</li><li><a href="https://github.com/umijs/qiankun" target="_blank" rel="noreferrer">https://github.com/umijs/qiankun</a></li></ul><h5 id="microapp" tabindex="-1">MicroApp <a class="header-anchor" href="#microapp" aria-label="Permalink to &quot;MicroApp&quot;">​</a></h5><ul><li>jd</li><li><a href="https://github.com/micro-zoe/micro-app" target="_blank" rel="noreferrer">https://github.com/micro-zoe/micro-app</a></li></ul><h5 id="garfish" tabindex="-1">garfish <a class="header-anchor" href="#garfish" aria-label="Permalink to &quot;garfish&quot;">​</a></h5><ul><li>字节</li><li><a href="https://github.com/modern-js-dev/garfish" target="_blank" rel="noreferrer">https://github.com/modern-js-dev/garfish</a></li></ul><h5 id="single-spa" tabindex="-1">single-spa <a class="header-anchor" href="#single-spa" aria-label="Permalink to &quot;single-spa&quot;">​</a></h5><h5 id="icestark" tabindex="-1">icestark <a class="header-anchor" href="#icestark" aria-label="Permalink to &quot;icestark&quot;">​</a></h5><h5 id="webpack5-module-federation" tabindex="-1">webpack5 module federation <a class="header-anchor" href="#webpack5-module-federation" aria-label="Permalink to &quot;webpack5 module federation&quot;">​</a></h5></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("微前端/社区方案.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
