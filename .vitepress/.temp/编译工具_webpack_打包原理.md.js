import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"编译工具/webpack/打包原理.md","filePath":"编译工具/webpack/打包原理.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "编译工具/webpack/打包原理.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="打包结果分析" tabindex="-1">打包结果分析 <a class="header-anchor" href="#打包结果分析" aria-label="Permalink to &quot;打包结果分析&quot;">​</a></h5><ul><li>最外层立即执行匿名函数，包裹整个bundle，构成自身的作用域</li><li>installedModules <ul><li>每个模块只在第一次被加载的时候执行，之后其导出值存储在该对象</li><li>再次被加载，只取值，不重新执行</li></ul></li><li><code>__webpack_require__</code>函数 <ul><li>用于模块加载</li></ul></li><li>modules <ul><li>编译后，产生依赖关系的模块会存在该变量</li></ul></li></ul><h5 id="运行逻辑" tabindex="-1">运行逻辑 <a class="header-anchor" href="#运行逻辑" aria-label="Permalink to &quot;运行逻辑&quot;">​</a></h5><ul><li>最外层匿名函数执行，初始化相关方法</li><li>加载入口模块</li><li>执行模块代码</li><li>遇到<code>__webpack_require__</code>进行模块加载</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("编译工具/webpack/打包原理.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
