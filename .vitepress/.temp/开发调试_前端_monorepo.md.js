import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/前端/monorepo.md","filePath":"开发调试/前端/monorepo.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/前端/monorepo.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="turborepo" tabindex="-1">turborepo <a class="header-anchor" href="#turborepo" aria-label="Permalink to &quot;turborepo&quot;">​</a></h5><p>vercel</p><h5 id="rushstack" tabindex="-1">rushstack <a class="header-anchor" href="#rushstack" aria-label="Permalink to &quot;rushstack&quot;">​</a></h5><p>微软</p><p>单仓库，多项目构建、发布方案</p><h5 id="nx" tabindex="-1">NX <a class="header-anchor" href="#nx" aria-label="Permalink to &quot;NX&quot;">​</a></h5><h5 id="lerna" tabindex="-1">lerna <a class="header-anchor" href="#lerna" aria-label="Permalink to &quot;lerna&quot;">​</a></h5></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/前端/monorepo.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const monorepo = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  monorepo as default
};
