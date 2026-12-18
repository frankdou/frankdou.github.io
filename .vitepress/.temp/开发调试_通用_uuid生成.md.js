import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/通用/uuid生成.md","filePath":"开发调试/通用/uuid生成.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/通用/uuid生成.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="snowflake" tabindex="-1">snowflake <a class="header-anchor" href="#snowflake" aria-label="Permalink to &quot;snowflake&quot;">​</a></h5><p>推特</p><h5 id="nanoid" tabindex="-1">nanoid <a class="header-anchor" href="#nanoid" aria-label="Permalink to &quot;nanoid&quot;">​</a></h5><p><a href="https://github.com/ai/nanoid" target="_blank" rel="noreferrer">https://github.com/ai/nanoid</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/通用/uuid生成.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const uuid__ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  uuid__ as default
};
