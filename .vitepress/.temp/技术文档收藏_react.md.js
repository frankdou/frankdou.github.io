import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"技术文档收藏/react.md","filePath":"技术文档收藏/react.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "技术文档收藏/react.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p><a href="https://overreacted.io/zh-hans/a-complete-guide-to-useeffect/" target="_blank" rel="noreferrer">https://overreacted.io/zh-hans/a-complete-guide-to-useeffect/</a></p><p><a href="https://zhuanlan.zhihu.com/p/92211533" target="_blank" rel="noreferrer">https://zhuanlan.zhihu.com/p/92211533</a></p><p><a href="https://zhuanlan.zhihu.com/p/113216415" target="_blank" rel="noreferrer">https://zhuanlan.zhihu.com/p/113216415</a></p><p><a href="https://github.com/7kms/react-illustration-series" target="_blank" rel="noreferrer">https://github.com/7kms/react-illustration-series</a></p><p><a href="https://react.iamkasong.com/" target="_blank" rel="noreferrer">https://react.iamkasong.com/</a></p><h5 id="mobx" tabindex="-1">mobx <a class="header-anchor" href="#mobx" aria-label="Permalink to &quot;mobx&quot;">​</a></h5><p><a href="https://github.com/dxmz/Mobx-Chinese-Interpretation" target="_blank" rel="noreferrer">https://github.com/dxmz/Mobx-Chinese-Interpretation</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("技术文档收藏/react.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const react = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  react as default
};
