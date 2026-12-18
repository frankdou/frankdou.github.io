import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"软件/数据库管理.md","filePath":"软件/数据库管理.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "软件/数据库管理.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="mysql管理" tabindex="-1">MySQL管理 <a class="header-anchor" href="#mysql管理" aria-label="Permalink to &quot;MySQL管理&quot;">​</a></h5><p><a href="https://github.com/Sequel-Ace/Sequel-Ace" target="_blank" rel="noreferrer">https://github.com/Sequel-Ace/Sequel-Ace</a></p><h5 id="another-redis-desktop-manager" tabindex="-1">another-redis-desktop-manager <a class="header-anchor" href="#another-redis-desktop-manager" aria-label="Permalink to &quot;another-redis-desktop-manager&quot;">​</a></h5><p>redis管理</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("软件/数据库管理.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _____ as default
};
