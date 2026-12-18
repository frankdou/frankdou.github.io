import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"数据库/工具.md","filePath":"数据库/工具.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "数据库/工具.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>BaaS</p><ul><li><a href="https://firebase.google.com" target="_blank" rel="noreferrer">https://firebase.google.com</a></li><li><a href="https://supabase.com/" target="_blank" rel="noreferrer">https://supabase.com/</a></li><li><a href="https://postgres.new/" target="_blank" rel="noreferrer">https://postgres.new/</a></li><li><a href="https://github.com/get-convex/convex-backend" target="_blank" rel="noreferrer">https://github.com/get-convex/convex-backend</a></li></ul><p>ORM</p><ul><li><a href="https://prisma.io/" target="_blank" rel="noreferrer">https://prisma.io/</a></li><li><a href="https://orm.drizzle.team/" target="_blank" rel="noreferrer">https://orm.drizzle.team/</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("数据库/工具.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
