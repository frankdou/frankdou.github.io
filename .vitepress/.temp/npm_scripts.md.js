import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"npm/scripts.md","filePath":"npm/scripts.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "npm/scripts.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h4 id="和-的区别" tabindex="-1">&amp;&amp;和&amp;的区别 <a class="header-anchor" href="#和-的区别" aria-label="Permalink to &quot;&amp;&amp;和&amp;的区别&quot;">​</a></h4><ul><li>&amp;&amp; <ul><li>按序执行，第一个命令彻底执行完毕，再执行第二个</li><li>第一个命令如果为watch类型，第二个不会执行</li></ul></li><li>&amp; <ul><li>并行执行，互不影响</li><li>windows存在兼容性，使用<code>npm-run-all</code>代替</li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("npm/scripts.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const scripts = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  scripts as default
};
