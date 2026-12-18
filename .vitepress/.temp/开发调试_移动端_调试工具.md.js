import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/移动端/调试工具.md","filePath":"开发调试/移动端/调试工具.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/移动端/调试工具.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="eruda" tabindex="-1">eruda <a class="header-anchor" href="#eruda" aria-label="Permalink to &quot;eruda&quot;">​</a></h5><p><a href="https://github.com/liriliri/eruda" target="_blank" rel="noreferrer">https://github.com/liriliri/eruda</a></p><h5 id="vconsole" tabindex="-1">vConsole <a class="header-anchor" href="#vconsole" aria-label="Permalink to &quot;vConsole&quot;">​</a></h5><p><a href="https://github.com/Tencent/vConsole" target="_blank" rel="noreferrer">https://github.com/Tencent/vConsole</a></p><h5 id="mdebug" tabindex="-1">mdebug <a class="header-anchor" href="#mdebug" aria-label="Permalink to &quot;mdebug&quot;">​</a></h5><p><a href="https://tnfe.github.io/mdebug" target="_blank" rel="noreferrer">https://tnfe.github.io/mdebug</a></p><h5 id="scrcpy" tabindex="-1">scrcpy <a class="header-anchor" href="#scrcpy" aria-label="Permalink to &quot;scrcpy&quot;">​</a></h5><p>通过USB显示、控制安卓机器</p><p><a href="https://github.com/Genymobile/scrcpy" target="_blank" rel="noreferrer">https://github.com/Genymobile/scrcpy</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/移动端/调试工具.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
