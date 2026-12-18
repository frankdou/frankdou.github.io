import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"开发调试/node/框架.md","filePath":"开发调试/node/框架.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "开发调试/node/框架.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="全栈框架" tabindex="-1">全栈框架 <a class="header-anchor" href="#全栈框架" aria-label="Permalink to &quot;全栈框架&quot;">​</a></h5><ul><li>blitzjs</li><li>redwood</li></ul><h5 id="ssr框架" tabindex="-1">SSR框架 <a class="header-anchor" href="#ssr框架" aria-label="Permalink to &quot;SSR框架&quot;">​</a></h5><ul><li>nextjs <ul><li>react</li></ul></li><li>nuxtjs <ul><li>vue</li></ul></li></ul><h5 id="框架" tabindex="-1">框架 <a class="header-anchor" href="#框架" aria-label="Permalink to &quot;框架&quot;">​</a></h5><ul><li>NestJS <ul><li>TypeScript</li><li>结合了 OOP （面向对象编程）、FP （函数式编程）和 FRP （函数响应式编程）</li></ul></li><li>fastify</li></ul><h5 id="headless-cms-通过配置平台配置api" tabindex="-1">Headless CMS（通过配置平台配置API） <a class="header-anchor" href="#headless-cms-通过配置平台配置api" aria-label="Permalink to &quot;Headless CMS（通过配置平台配置API）&quot;">​</a></h5><ul><li>Strapi</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("开发调试/node/框架.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
