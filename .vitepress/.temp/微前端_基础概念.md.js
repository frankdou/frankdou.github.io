import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"微前端/基础概念.md","filePath":"微前端/基础概念.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "微前端/基础概念.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>微前端是一种前端架构，其目标是将单体应用拆分成小块、具有独立功能的微服务，并允许这些服务可以独立开发、部署和维护。</p><h4 id="方案" tabindex="-1">方案 <a class="header-anchor" href="#方案" aria-label="Permalink to &quot;方案&quot;">​</a></h4><h5 id="npm方式" tabindex="-1">npm方式 <a class="header-anchor" href="#npm方式" aria-label="Permalink to &quot;npm方式&quot;">​</a></h5><ul><li>NPM形式发布源码，打包时集成</li></ul><h5 id="iframe" tabindex="-1">iframe <a class="header-anchor" href="#iframe" aria-label="Permalink to &quot;iframe&quot;">​</a></h5><ul><li>基座工程、子工程建立通信机制</li></ul><h5 id="通用中心路由基座式" tabindex="-1">通用中心路由基座式 <a class="header-anchor" href="#通用中心路由基座式" aria-label="Permalink to &quot;通用中心路由基座式&quot;">​</a></h5><ul><li><p>可以使用不同技术栈</p></li><li><p>统一由基座工程进行管理，按照DOM节点的注册、挂载、卸载来完成</p></li></ul><h5 id="特定中心路由基座式" tabindex="-1">特定中心路由基座式 <a class="header-anchor" href="#特定中心路由基座式" aria-label="Permalink to &quot;特定中心路由基座式&quot;">​</a></h5><ul><li><p>使用相同技术栈</p></li><li><p>子工程复用基座工程的公共基建</p></li></ul><h4 id="应用加载" tabindex="-1">应用加载 <a class="header-anchor" href="#应用加载" aria-label="Permalink to &quot;应用加载&quot;">​</a></h4><ul><li>目前常用两种入口格式 <ul><li>html</li><li>js</li></ul></li><li>依赖关系 <ul><li>构建时组合</li><li>运行时组合</li></ul></li></ul><h4 id="注意点" tabindex="-1">注意点 <a class="header-anchor" href="#注意点" aria-label="Permalink to &quot;注意点&quot;">​</a></h4><h5 id="主工程基座" tabindex="-1">主工程基座 <a class="header-anchor" href="#主工程基座" aria-label="Permalink to &quot;主工程基座&quot;">​</a></h5><ul><li>公共依赖管理</li><li>子应用注册</li><li>子应用加载、挂载 <ul><li>初始化、权限守卫、i18n语言</li></ul></li><li>子应用卸载 <ul><li>卸载 script 标签、style 标签等</li></ul></li><li>子应用更新 <ul><li>版本更新</li></ul></li></ul><h5 id="应用管理" tabindex="-1">应用管理 <a class="header-anchor" href="#应用管理" aria-label="Permalink to &quot;应用管理&quot;">​</a></h5><ul><li>异步加载子应用</li><li>路由管理</li><li>应用间通信，数据共享</li></ul><h5 id="沙箱隔离" tabindex="-1">沙箱隔离 <a class="header-anchor" href="#沙箱隔离" aria-label="Permalink to &quot;沙箱隔离&quot;">​</a></h5><ul><li>子应用间减少相互副作用</li><li>样式隔离</li><li>事件隔离</li><li>全局变量隔离</li></ul><h5 id="异常处理" tabindex="-1">异常处理 <a class="header-anchor" href="#异常处理" aria-label="Permalink to &quot;异常处理&quot;">​</a></h5><ul><li>报错时的统一处理，比如加载失败、或者路由匹配失败</li></ul><p>refs： <a href="https://tech.meituan.com/2020/02/27/meituan-waimai-micro-frontends-practice.html" target="_blank" rel="noreferrer">https://tech.meituan.com/2020/02/27/meituan-waimai-micro-frontends-practice.html</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("微前端/基础概念.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
