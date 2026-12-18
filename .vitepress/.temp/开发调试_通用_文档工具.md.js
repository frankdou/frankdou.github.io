import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/通用/文档工具.md","filePath":"开发调试/通用/文档工具.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/通用/文档工具.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><ul><li>gitbook</li><li>docusaurus</li><li>hexo</li><li>docsify</li><li>vuepress</li><li>gridsome</li><li>gatsby</li><li>storybook</li><li>eleventy</li><li>astro</li><li>nextjs <ul><li>Nextra <ul><li>博客、文档通用</li></ul></li></ul></li><li>gray-matter <ul><li>头部描述parse工具</li></ul></li><li>giscus <ul><li>github，discussions工具</li><li><a href="https://github.com/giscus/giscus" target="_blank" rel="noreferrer">https://github.com/giscus/giscus</a></li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/通用/文档工具.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
