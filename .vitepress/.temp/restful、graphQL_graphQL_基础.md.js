import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"restful、graphQL/graphQL/基础.md","filePath":"restful、graphQL/graphQL/基础.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "restful、graphQL/graphQL/基础.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="优点" tabindex="-1">优点 <a class="header-anchor" href="#优点" aria-label="Permalink to &quot;优点&quot;">​</a></h5><ul><li>自由定制数据</li><li>多次请求合并为一个</li><li>错误、异常信息更为明确</li><li>返回的数据格式与查询请求一致</li><li>使用单一的endpoint <ul><li>没有多endpoint的维护负担</li><li>只使用一种http方式 <ul><li>post</li></ul></li></ul></li><li>API调用者不用关心背后的实现，API提供者不用关心视图的组合方式</li></ul><h5 id="缺点" tabindex="-1">缺点 <a class="header-anchor" href="#缺点" aria-label="Permalink to &quot;缺点&quot;">​</a></h5><ul><li>需要避免单点问题</li><li>需要更加关注可扩展性</li><li>需要更加关注数据库和缓存的访问</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("restful、graphQL/graphQL/基础.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
