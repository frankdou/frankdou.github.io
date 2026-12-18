import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"restful、graphQL/restful.md","filePath":"restful、graphQL/restful.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "restful、graphQL/restful.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="restful" tabindex="-1">restful <a class="header-anchor" href="#restful" aria-label="Permalink to &quot;restful&quot;">​</a></h5><p><strong>服务端</strong>无状态</p><h6 id="优点" tabindex="-1">优点 <a class="header-anchor" href="#优点" aria-label="Permalink to &quot;优点&quot;">​</a></h6><ul><li>简单直接 <ul><li>基于url，方便监控、缓存</li></ul></li><li>扩展性强</li><li>兼容性强</li><li>标准化</li></ul><h6 id="缺点" tabindex="-1">缺点 <a class="header-anchor" href="#缺点" aria-label="Permalink to &quot;缺点&quot;">​</a></h6><ul><li>数据定制问题 <ul><li>过滤、etc</li></ul></li><li>多次请求不能合并</li><li>异常、报错信息，没有统一的规范</li><li>返回数据格式不确定</li><li>前端需要配置较多的endpoint</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("restful、graphQL/restful.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const restful = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  restful as default
};
