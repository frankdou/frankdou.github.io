import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"编译工具/esbuild.md","filePath":"编译工具/esbuild.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "编译工具/esbuild.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="由go编写-并被编译成原生代码" tabindex="-1">由Go编写，并被编译成原生代码 <a class="header-anchor" href="#由go编写-并被编译成原生代码" aria-label="Permalink to &quot;由Go编写，并被编译成原生代码&quot;">​</a></h5><p>Go语言是一种系统级语言，具有很高的执行效率和并发性能 Go的堆在所有线程之间共享， 而 JavaScript 则是每个线程都拥有一个单独的堆</p><h5 id="极大的利用了并行性" tabindex="-1">极大的利用了并行性 <a class="header-anchor" href="#极大的利用了并行性" aria-label="Permalink to &quot;极大的利用了并行性&quot;">​</a></h5><p>esbuild内部的算法经过了精心设计，以最大限度地利用多核系统，使得编译速度更加快速</p><h5 id="所有内容都是从-0-开始编写" tabindex="-1">所有内容都是从 0 开始编写 <a class="header-anchor" href="#所有内容都是从-0-开始编写" aria-label="Permalink to &quot;所有内容都是从 0 开始编写&quot;">​</a></h5><p>不使用第三方库，从 0 开始就考虑到性能， 确保采用一致的数据结构以避免昂贵的转换过程</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("编译工具/esbuild.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const esbuild = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  esbuild as default
};
