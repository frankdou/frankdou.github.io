import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"安全/xss.md","filePath":"安全/xss.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "安全/xss.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>攻击的代码被服务端写入进数据库中，当用户浏览页面时，嵌入其中的代码执行cookie暴露，从而达到恶意攻击用户的目的</p><h5 id="防护策略" tabindex="-1">防护策略 <a class="header-anchor" href="#防护策略" aria-label="Permalink to &quot;防护策略&quot;">​</a></h5><ul><li>转义字符 <ul><li>转义输入输出的内容，对于尖括号、斜杠等进行转义</li></ul></li><li>不要直接字符串拼接html，使用一些模板（安全策略）库处理 <ul><li>对内容进行过滤和转译</li></ul></li><li>CSP <ul><li>建立白名单，开发者明确告诉浏览器哪些外部资源 可以加载和执行</li><li><a href="https://developer.mozilla.org/zh-CN/docs/Web/HTTP/CSP" target="_blank" rel="noreferrer">https://developer.mozilla.org/zh-CN/docs/Web/HTTP/CSP</a></li><li>gmail</li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("安全/xss.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const xss = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  xss as default
};
