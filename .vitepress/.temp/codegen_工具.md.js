import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"codegen/工具.md","filePath":"codegen/工具.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "codegen/工具.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="openapi" tabindex="-1">openapi <a class="header-anchor" href="#openapi" aria-label="Permalink to &quot;openapi&quot;">​</a></h5><ul><li><a href="https://github.com/OpenAPITools/openapi-generator" target="_blank" rel="noreferrer">https://github.com/OpenAPITools/openapi-generator</a></li><li><a href="https://github.com/drwpow/openapi-typescript" target="_blank" rel="noreferrer">https://github.com/drwpow/openapi-typescript</a></li></ul><h5 id="swagger" tabindex="-1">swagger <a class="header-anchor" href="#swagger" aria-label="Permalink to &quot;swagger&quot;">​</a></h5><ul><li><a href="https://github.com/acacode/swagger-typescript-api" target="_blank" rel="noreferrer">https://github.com/acacode/swagger-typescript-api</a></li></ul><h5 id="darabonba" tabindex="-1">darabonba <a class="header-anchor" href="#darabonba" aria-label="Permalink to &quot;darabonba&quot;">​</a></h5><ul><li>阿里</li><li><a href="https://github.com/aliyun/darabonba" target="_blank" rel="noreferrer">https://github.com/aliyun/darabonba</a></li></ul><h5 id="json生成interface" tabindex="-1">json生成interface <a class="header-anchor" href="#json生成interface" aria-label="Permalink to &quot;json生成interface&quot;">​</a></h5><ul><li><a href="https://www.npmjs.com/package/json-ts" target="_blank" rel="noreferrer">https://www.npmjs.com/package/json-ts</a></li></ul><h5 id="swagger-js-codegen" tabindex="-1">swagger-js-codegen <a class="header-anchor" href="#swagger-js-codegen" aria-label="Permalink to &quot;swagger-js-codegen&quot;">​</a></h5><ul><li>支持自定义生成</li></ul><h5 id="thrift-typescript" tabindex="-1">thrift-typescript <a class="header-anchor" href="#thrift-typescript" aria-label="Permalink to &quot;thrift-typescript&quot;">​</a></h5><ul><li>将thrift文件转为ts方法、类型定义使用</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("codegen/工具.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
