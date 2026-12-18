import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"1.x、2.0、3.0/3.0.md","filePath":"1.x、2.0、3.0/3.0.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "1.x、2.0、3.0/3.0.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><blockquote><p>2.0使用了多路复用，只需要一个TCP连接。当这个连接出现问题，会导致2.0的表现反倒不如1.x</p></blockquote><p>QUIC为3.0底层支撑协议</p><p>基于UDP实现</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("1.x、2.0、3.0/3.0.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _3_0 = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _3_0 as default
};
