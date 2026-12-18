import { ssrRenderAttrs, ssrRenderAttr } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/async/concurrency+parallelism.jpeg";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"异步编程/并发、并行.md","filePath":"异步编程/并发、并行.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "异步编程/并发、并行.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="并发" tabindex="-1">并发 <a class="header-anchor" href="#并发" aria-label="Permalink to &quot;并发&quot;">​</a></h5><p>concurrency</p><p>宏观概念，支持多个任务的<strong>响应</strong></p><h5 id="并行" tabindex="-1">并行 <a class="header-anchor" href="#并行" aria-label="Permalink to &quot;并行&quot;">​</a></h5><p>parallelism</p><p>微观概念，支持多个任务的同时<strong>执行</strong></p><p><img${ssrRenderAttr("src", _imports_0)} alt=""></p><p>ref:</p><p><a href="https://www.zhihu.com/question/33515481" target="_blank" rel="noreferrer">https://www.zhihu.com/question/33515481</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("异步编程/并发、并行.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _____ as default
};
