import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"ssr/框架.md","filePath":"ssr/框架.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "ssr/框架.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="hydrogen" tabindex="-1">hydrogen <a class="header-anchor" href="#hydrogen" aria-label="Permalink to &quot;hydrogen&quot;">​</a></h5><ul><li><a href="https://github.com/Shopify/hydrogen" target="_blank" rel="noreferrer">https://github.com/Shopify/hydrogen</a></li><li>Shopify</li><li>组件流式返回</li></ul><h5 id="next-js" tabindex="-1">Next.js <a class="header-anchor" href="#next-js" aria-label="Permalink to &quot;Next.js&quot;">​</a></h5><ul><li>Vercel开发</li></ul><h5 id="remix" tabindex="-1">remix <a class="header-anchor" href="#remix" aria-label="Permalink to &quot;remix&quot;">​</a></h5><ul><li>React Router团队所开发</li><li>通过link的hover预加载下个页面的内容</li><li>通过url分析页面需要渲染的所有子路由（组件），并发加载，直出页面</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("ssr/框架.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __ as default
};
