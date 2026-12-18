import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"npm/模块.md","filePath":"npm/模块.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "npm/模块.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="私有化部署" tabindex="-1">私有化部署 <a class="header-anchor" href="#私有化部署" aria-label="Permalink to &quot;私有化部署&quot;">​</a></h5><p>Verdaccio</p><h5 id="打补丁" tabindex="-1">打补丁 <a class="header-anchor" href="#打补丁" aria-label="Permalink to &quot;打补丁&quot;">​</a></h5><p>patch-package</p><p><a href="https://juejin.cn/post/6962554654643191815" target="_blank" rel="noreferrer">https://juejin.cn/post/6962554654643191815</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("npm/模块.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
