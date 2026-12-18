import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"taro/react-native/相关工具.md","filePath":"taro/react-native/相关工具.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "taro/react-native/相关工具.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="expo-cli" tabindex="-1">expo-cli <a class="header-anchor" href="#expo-cli" aria-label="Permalink to &quot;expo-cli&quot;">​</a></h5><ul><li>包含工具、函数、服务、预览客户端</li><li>可以不需要 Mac/Xcode 开发iosAPP <ul><li><a href="https://github.com/expo/expo-cli" target="_blank" rel="noreferrer">https://github.com/expo/expo-cli</a></li><li>参考项目 <ul><li><a href="https://github.com/OneKeyHQ/app-monorepo" target="_blank" rel="noreferrer">https://github.com/OneKeyHQ/app-monorepo</a></li></ul></li></ul></li></ul><p>refs：</p><p><a href="https://ithelp.ithome.com.tw/articles/10190720" target="_blank" rel="noreferrer">https://ithelp.ithome.com.tw/articles/10190720</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("taro/react-native/相关工具.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
