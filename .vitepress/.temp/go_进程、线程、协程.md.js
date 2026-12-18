import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"go/进程、线程、协程.md","filePath":"go/进程、线程、协程.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "go/进程、线程、协程.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="进程" tabindex="-1">进程 <a class="header-anchor" href="#进程" aria-label="Permalink to &quot;进程&quot;">​</a></h5><ul><li>独享堆、栈</li><li>由操作系统调度</li></ul><h5 id="线程" tabindex="-1">线程 <a class="header-anchor" href="#线程" aria-label="Permalink to &quot;线程&quot;">​</a></h5><ul><li>轻量</li><li>共享堆 <ul><li>减少了对内存的占用</li></ul></li><li>独享栈</li><li>由操作系统调度</li></ul><h5 id="协程" tabindex="-1">协程 <a class="header-anchor" href="#协程" aria-label="Permalink to &quot;协程&quot;">​</a></h5><ul><li>最轻量</li><li>共享堆</li><li>独享栈</li><li>由自己来调度 <ul><li>减少了操作系统调度成本</li></ul></li><li>一个请求可能会创建不止一个协程，来服务该请求 <ul><li>通过Context共享数据，不同请求的上下文不互通</li><li>独立作用域 <ul><li>session</li><li>token</li><li>etc</li></ul></li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("go/进程、线程、协程.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ________ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ________ as default
};
