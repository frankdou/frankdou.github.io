import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"设计模式/mvvm.md","filePath":"设计模式/mvvm.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "设计模式/mvvm.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>MVVM（Model–View–ViewModel）是一种前端架构模式。在<code>MVVM</code>框架下视图和模型是不能直接通信的，只能通过<code>ViewModel</code>进行交互，它能够监听到数据的变化，然后通知视图进行自动更新。而当用户操作视图时，<code>ViewModel</code>也能监听到视图的变化，然后通知数据做相应改动，这实际上就实现了数据的双向绑定</p><h5 id="model-模型" tabindex="-1">Model（模型） <a class="header-anchor" href="#model-模型" aria-label="Permalink to &quot;Model（模型）&quot;">​</a></h5><p>数据模型，即应用程序中用于保存数据的对象</p><h5 id="view-视图" tabindex="-1">View（视图） <a class="header-anchor" href="#view-视图" aria-label="Permalink to &quot;View（视图）&quot;">​</a></h5><p>用户界面，即呈现给用户的界面元素</p><h5 id="viewmodel-视图模型" tabindex="-1">ViewModel（视图模型） <a class="header-anchor" href="#viewmodel-视图模型" aria-label="Permalink to &quot;ViewModel（视图模型）&quot;">​</a></h5><p>视图模型，它是View和Model之间的中间层。 ViewModel将Model中的数据（loading状态、提示文字、etc）同步到View中，并且负责处理View中的用户的行为逻辑（事件、操作），并将其转换为Model操作</p><p>ref：</p><ul><li><a href="https://www.jianshu.com/p/a898ef83f38c" target="_blank" rel="noreferrer">https://www.jianshu.com/p/a898ef83f38c</a></li><li><a href="https://juejin.cn/post/6870870526341054478" target="_blank" rel="noreferrer">https://juejin.cn/post/6870870526341054478</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("设计模式/mvvm.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const mvvm = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  mvvm as default
};
