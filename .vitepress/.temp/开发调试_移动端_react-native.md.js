import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/移动端/react-native.md","filePath":"开发调试/移动端/react-native.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/移动端/react-native.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="expo" tabindex="-1">expo <a class="header-anchor" href="#expo" aria-label="Permalink to &quot;expo&quot;">​</a></h5><p>降低rn环境配置复杂度</p><p><a href="https://github.com/expo/expo" target="_blank" rel="noreferrer">https://github.com/expo/expo</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/移动端/react-native.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const reactNative = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  reactNative as default
};
