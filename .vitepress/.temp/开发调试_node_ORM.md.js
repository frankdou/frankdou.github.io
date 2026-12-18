import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/node/ORM.md","filePath":"开发调试/node/ORM.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/node/ORM.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="prisma" tabindex="-1">prisma <a class="header-anchor" href="#prisma" aria-label="Permalink to &quot;prisma&quot;">​</a></h5><p><a href="https://github.com/prisma/prisma-examples" target="_blank" rel="noreferrer">https://github.com/prisma/prisma-examples</a></p><h5 id="apijson" tabindex="-1">APIJSON <a class="header-anchor" href="#apijson" aria-label="Permalink to &quot;APIJSON&quot;">​</a></h5><p>腾讯开源项目</p><h5 id="typeorm" tabindex="-1">TypeORM <a class="header-anchor" href="#typeorm" aria-label="Permalink to &quot;TypeORM&quot;">​</a></h5></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/node/ORM.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ORM = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ORM as default
};
