import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/通用/项目.md","filePath":"开发调试/通用/项目.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/通用/项目.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="yearning" tabindex="-1">yearning <a class="header-anchor" href="#yearning" aria-label="Permalink to &quot;yearning&quot;">​</a></h5><p>sql审核</p><p><a href="https://guide.yearning.io/" target="_blank" rel="noreferrer">https://guide.yearning.io/</a></p><h5 id="agora-flat" tabindex="-1">Agora Flat <a class="header-anchor" href="#agora-flat" aria-label="Permalink to &quot;Agora Flat&quot;">​</a></h5><p>开源教室</p><p>三端支持：Web、Windows、macOS</p><p><a href="https://github.com/netless-io/flat" target="_blank" rel="noreferrer">https://github.com/netless-io/flat</a></p><h5 id="casdoor" tabindex="-1">casdoor <a class="header-anchor" href="#casdoor" aria-label="Permalink to &quot;casdoor&quot;">​</a></h5><p>支持OAuth 2.0, OIDC, SAML and CAS</p><p><a href="https://github.com/casdoor/casdoor" target="_blank" rel="noreferrer">https://github.com/casdoor/casdoor</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/通用/项目.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
