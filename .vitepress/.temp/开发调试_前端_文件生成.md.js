import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/前端/文件生成.md","filePath":"开发调试/前端/文件生成.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/前端/文件生成.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="filesaver-js" tabindex="-1">FileSaver.js <a class="header-anchor" href="#filesaver-js" aria-label="Permalink to &quot;FileSaver.js&quot;">​</a></h5><p><a href="https://github.com/eligrey/FileSaver.js/" target="_blank" rel="noreferrer">https://github.com/eligrey/FileSaver.js/</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/前端/文件生成.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
