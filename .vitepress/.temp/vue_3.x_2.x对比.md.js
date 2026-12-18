import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"vue/3.x/2.x对比.md","filePath":"vue/3.x/2.x对比.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "vue/3.x/2.x对比.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><table tabindex="0"><thead><tr><th>Options API</th><th>Composition API</th><th></th></tr></thead><tbody><tr><td>不利于复用</td><td>更易复用、可测试（js函数）</td><td></td></tr><tr><td>命名冲突</td><td>灵活组合</td><td></td></tr><tr><td>上下文丢失</td><td>更好的上下文支持</td><td></td></tr><tr><td>有限的类型支持</td><td>TS类型支持</td><td></td></tr><tr><td>按api进行组织（比如所有的methods、computed、etc）</td><td>按功能、逻辑，将组件中相互关联的部分拆分成更小的函数，不用强制按照生命周期划分</td><td></td></tr><tr><td></td><td>代码体积更小</td><td></td></tr><tr><td></td><td>每个函数可独立进行使用，不必绑定vue，解耦</td><td></td></tr></tbody></table><h5 id="性能" tabindex="-1">性能 <a class="header-anchor" href="#性能" aria-label="Permalink to &quot;性能&quot;">​</a></h5><ul><li>实例化开销减少 <ul><li>2.0 创建实例，需要暴露很多属性出来，而它们都是通过Object.defineProperty定义的</li><li>3.0 丢掉了属性定义的过程，通过proxy动态拦截返回</li></ul></li><li>对虚拟 DOM 进行了重写、对模板的编译进行了优化操作 <ul><li>3.0 借助模板分析，动静分离，更新时候不需要重新创建相关节点</li></ul></li><li>TreeShaking <ul><li>2.0 大量的 API 挂载在 Vue 对象的原型上，难以实现 TreeShaking</li></ul></li><li>响应式（追踪依赖） <ul><li>2.0 vue.observable</li><li>3.0 reactivity</li></ul></li></ul><h5 id="功能" tabindex="-1">功能 <a class="header-anchor" href="#功能" aria-label="Permalink to &quot;功能&quot;">​</a></h5><ul><li>TypeScript 支持 <ul><li>所有属性都放在了 this 对象上，难以推导组件的数据类型</li></ul></li><li>Composition API</li><li>Custom renderer API（自定义渲染）</li><li>Teleport全局弹窗等</li><li>不限制单个根节点</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("vue/3.x/2.x对比.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _2_x__ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _2_x__ as default
};
