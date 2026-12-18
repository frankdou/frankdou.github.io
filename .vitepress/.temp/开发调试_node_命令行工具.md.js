import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/node/命令行工具.md","filePath":"开发调试/node/命令行工具.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/node/命令行工具.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="zx" tabindex="-1">zx <a class="header-anchor" href="#zx" aria-label="Permalink to &quot;zx&quot;">​</a></h5><ul><li><a href="https://github.com/google/zx" target="_blank" rel="noreferrer">https://github.com/google/zx</a></li><li>内置模块 <ul><li>minimist <ul><li>获取命令行参数</li></ul></li><li>globby <ul><li>匹配文件</li></ul></li><li>fs-extra <ul><li>文件操作</li></ul></li><li>chalk <ul><li>终端彩色输出日志</li></ul></li><li>...</li></ul></li></ul><h5 id="shelljs" tabindex="-1">shelljs <a class="header-anchor" href="#shelljs" aria-label="Permalink to &quot;shelljs&quot;">​</a></h5><h5 id="clipanion" tabindex="-1">clipanion <a class="header-anchor" href="#clipanion" aria-label="Permalink to &quot;clipanion&quot;">​</a></h5><ul><li>ts</li><li>with no runtime dependencies</li></ul><h5 id="commander-js" tabindex="-1">Commander.js <a class="header-anchor" href="#commander-js" aria-label="Permalink to &quot;Commander.js&quot;">​</a></h5></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/node/命令行工具.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _____ as default
};
