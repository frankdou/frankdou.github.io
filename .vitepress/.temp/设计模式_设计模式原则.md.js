import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"设计模式/设计模式原则.md","filePath":"设计模式/设计模式原则.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "设计模式/设计模式原则.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h4 id="单一职责" tabindex="-1">单一职责 <a class="header-anchor" href="#单一职责" aria-label="Permalink to &quot;单一职责&quot;">​</a></h4><p>一个类只负责一个职责，不要将多个职责耦合在同一个类中</p><h4 id="开放封闭" tabindex="-1">开放封闭 <a class="header-anchor" href="#开放封闭" aria-label="Permalink to &quot;开放封闭&quot;">​</a></h4><p>开放扩展，封闭修改。软件实体（类、模块、函数等）应该容易扩展，但是不应该修改。</p><h4 id="里氏替换" tabindex="-1">里氏替换 <a class="header-anchor" href="#里氏替换" aria-label="Permalink to &quot;里氏替换&quot;">​</a></h4><p>子类在功能扩展的过程中，应该保证父类中已有的方法可以正常工作，原有功能不被破坏。</p><h4 id="依赖倒置" tabindex="-1">依赖倒置 <a class="header-anchor" href="#依赖倒置" aria-label="Permalink to &quot;依赖倒置&quot;">​</a></h4><p>依赖倒置原则建议高层模块和底层模块都应该依赖于抽象接口。 抽象不应该依赖于具体实现，具体实现应该依赖于抽象。</p><h4 id="接口隔离" tabindex="-1">接口隔离 <a class="header-anchor" href="#接口隔离" aria-label="Permalink to &quot;接口隔离&quot;">​</a></h4><p>客户端不应该依赖于它不需要的接口。一个类不应该强制它的用户实现它们不需要的方法。</p><h4 id="最少知识" tabindex="-1">最少知识 <a class="header-anchor" href="#最少知识" aria-label="Permalink to &quot;最少知识&quot;">​</a></h4><p>一个对象应该对其他对象最少知道的情况下，完成自身的职责。</p><h4 id="组合-聚合复用" tabindex="-1">组合/聚合复用 <a class="header-anchor" href="#组合-聚合复用" aria-label="Permalink to &quot;组合/聚合复用&quot;">​</a></h4><p>尽量使用组合或聚合复用已存在的对象，而不是通过继承来实现。继承会增加系统的耦合性，也会使代码难以维护和扩展</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("设计模式/设计模式原则.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ______ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ______ as default
};
