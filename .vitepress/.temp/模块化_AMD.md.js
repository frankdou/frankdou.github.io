import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"模块化/AMD.md","filePath":"模块化/AMD.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "模块化/AMD.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="amd异步模块定义" tabindex="-1">AMD异步模块定义 <a class="header-anchor" href="#amd异步模块定义" aria-label="Permalink to &quot;AMD异步模块定义&quot;">​</a></h5><p>与 CommonJS、ES6module最大的不同在于，采用<strong>异步</strong>的方式去加载依赖的模块</p><h5 id="优点" tabindex="-1">优点 <a class="header-anchor" href="#优点" aria-label="Permalink to &quot;优点&quot;">​</a></h5><ul><li>模块加载非阻塞 <ul><li>异步</li></ul></li></ul><h5 id="缺点" tabindex="-1">缺点 <a class="header-anchor" href="#缺点" aria-label="Permalink to &quot;缺点&quot;">​</a></h5><ul><li>语法冗长</li><li>过多依赖时，造成callback hell</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("模块化/AMD.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const AMD = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  AMD as default
};
