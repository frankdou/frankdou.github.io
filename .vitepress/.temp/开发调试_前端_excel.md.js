import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/前端/excel.md","filePath":"开发调试/前端/excel.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/前端/excel.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="x-spreadsheet" tabindex="-1">x-spreadsheet <a class="header-anchor" href="#x-spreadsheet" aria-label="Permalink to &quot;x-spreadsheet&quot;">​</a></h5><p>canvas处理</p><h5 id="revogrid" tabindex="-1">revogrid <a class="header-anchor" href="#revogrid" aria-label="Permalink to &quot;revogrid&quot;">​</a></h5><p>功能丰富、高性能</p><p><a href="https://github.com/revolist/revogrid" target="_blank" rel="noreferrer">https://github.com/revolist/revogrid</a></p><h5 id="sheetjs" tabindex="-1">sheetjs <a class="header-anchor" href="#sheetjs" aria-label="Permalink to &quot;sheetjs&quot;">​</a></h5><p>兼容性更好</p><p><a href="https://github.com/SheetJS/sheetjs" target="_blank" rel="noreferrer">https://github.com/SheetJS/sheetjs</a></p><h5 id="canvas-datagrid" tabindex="-1">canvas-datagrid <a class="header-anchor" href="#canvas-datagrid" aria-label="Permalink to &quot;canvas-datagrid&quot;">​</a></h5><p><a href="https://github.com/TonyGermaneri/canvas-datagrid" target="_blank" rel="noreferrer">https://github.com/TonyGermaneri/canvas-datagrid</a></p><h5 id="luckysheet" tabindex="-1">Luckysheet <a class="header-anchor" href="#luckysheet" aria-label="Permalink to &quot;Luckysheet&quot;">​</a></h5><p>国产</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/前端/excel.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const excel = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  excel as default
};
