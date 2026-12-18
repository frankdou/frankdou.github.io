import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"npm/yalc.md","filePath":"npm/yalc.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "npm/yalc.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p><strong>npm本地依赖管理</strong></p><ul><li>项目中添加模块 <ul><li><code>yalc add xxx</code></li></ul></li><li>项目中删除模块 <ul><li><code>yalc remove xxx</code></li></ul></li><li>检查项目中依赖的本地模块 <ul><li><code>yalc check</code></li></ul></li><li>模块版本发布 <ul><li>yalc push --sig <ul><li>sig是为了能触发重新编译</li><li><a href="https://stackoverflow.com/questions/71030561/webpack-doesnt-pick-up-local-node-modules-updates" target="_blank" rel="noreferrer">https://stackoverflow.com/questions/71030561/webpack-doesnt-pick-up-local-node-modules-updates</a></li></ul></li></ul></li></ul><p><a href="https://github.com/wclr/yalc" target="_blank" rel="noreferrer">https://github.com/wclr/yalc</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("npm/yalc.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const yalc = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  yalc as default
};
