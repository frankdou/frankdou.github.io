import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"webassembly/模块.md","filePath":"webassembly/模块.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "webassembly/模块.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><ul><li><p>Emscripten</p><ul><li>LLVM字节码到WebAssembly的编译器</li></ul></li><li><p>AssemblyScript</p><ul><li>编译ts到WebAssembly（通过binaryen编译器）</li></ul></li><li><p>web版SQLite</p><ul><li><a href="https://github.com/sql-js/sql.js" target="_blank" rel="noreferrer">https://github.com/sql-js/sql.js</a></li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("webassembly/模块.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
