import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"restful、graphQL/graphQL/工具.md","filePath":"restful、graphQL/graphQL/工具.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "restful、graphQL/graphQL/工具.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="框架选择" tabindex="-1">框架选择 <a class="header-anchor" href="#框架选择" aria-label="Permalink to &quot;框架选择&quot;">​</a></h5><ul><li><h6 id="replay" tabindex="-1">replay <a class="header-anchor" href="#replay" aria-label="Permalink to &quot;replay&quot;">​</a></h6><ul><li>facebook</li><li>与react结合更好</li></ul></li><li><h6 id="apollo" tabindex="-1">apollo <a class="header-anchor" href="#apollo" aria-label="Permalink to &quot;apollo&quot;">​</a></h6><ul><li>社区</li><li>更平滑、开放</li><li>apollo-server <ul><li><a href="https://github.com/apollographql/apollo-server" target="_blank" rel="noreferrer">https://github.com/apollographql/apollo-server</a></li></ul></li><li>apollo-client <ul><li><a href="https://github.com/apollographql/apollo-client" target="_blank" rel="noreferrer">https://github.com/apollographql/apollo-client</a></li></ul></li></ul></li><li><p>hasura/graphql-engine</p></li></ul><h5 id="第三方客户端" tabindex="-1">第三方客户端 <a class="header-anchor" href="#第三方客户端" aria-label="Permalink to &quot;第三方客户端&quot;">​</a></h5><ul><li>altair <ul><li><a href="https://github.com/altair-graphql/altair" target="_blank" rel="noreferrer">https://github.com/altair-graphql/altair</a></li></ul></li></ul><h5 id="其他" tabindex="-1">其他 <a class="header-anchor" href="#其他" aria-label="Permalink to &quot;其他&quot;">​</a></h5><ul><li><a href="https://github.com/hasura/graphql-engine" target="_blank" rel="noreferrer">https://github.com/hasura/graphql-engine</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("restful、graphQL/graphQL/工具.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
