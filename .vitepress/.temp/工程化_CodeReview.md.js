import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"工程化/CodeReview.md","filePath":"工程化/CodeReview.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "工程化/CodeReview.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="代码格式" tabindex="-1">代码格式 <a class="header-anchor" href="#代码格式" aria-label="Permalink to &quot;代码格式&quot;">​</a></h5><ul><li>eslint、tslint、etc</li><li>husky</li><li>changelog</li><li>CI流水线 <ul><li>eslint，开启 cache，增量校验</li></ul></li></ul><h5 id="代码错误" tabindex="-1">代码错误 <a class="header-anchor" href="#代码错误" aria-label="Permalink to &quot;代码错误&quot;">​</a></h5><ul><li>全局变量未及时解除引用</li><li>定时器是否及时清理</li><li>监听事件是否有解绑</li><li>第三方库的销毁</li><li>异步操作是否有异常处理</li><li>取值时是否进行了空判断、调用函数时是否进行了类型判断</li></ul><h5 id="style" tabindex="-1">Style <a class="header-anchor" href="#style" aria-label="Permalink to &quot;Style&quot;">​</a></h5><ul><li>回调、判断，嵌套层级控制</li><li>DRY</li><li>不直接修改基础对象</li><li>函数长度精简</li><li>注释规范化</li><li>命名规范</li></ul><h5 id="优化" tabindex="-1">优化 <a class="header-anchor" href="#优化" aria-label="Permalink to &quot;优化&quot;">​</a></h5><ul><li>CDN</li><li>避免大量直接操作dom</li><li>并发请求</li><li>gzip</li><li>etc</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("工程化/CodeReview.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const CodeReview = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  CodeReview as default
};
