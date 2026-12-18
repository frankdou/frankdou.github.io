import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"安全/csrf.md","filePath":"安全/csrf.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "安全/csrf.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><p>跨站请求伪造（Cross-site request forgery），利用用户已经登录的身份，在未经授权的情况下执行某些预定的操作</p><p><strong>XSS</strong>利用的是用户对网站的信任，<strong>CSRF</strong>利用的是网站对用户访问环境的信任</p><h5 id="防护策略" tabindex="-1">防护策略 <a class="header-anchor" href="#防护策略" aria-label="Permalink to &quot;防护策略&quot;">​</a></h5><ul><li>对Cookie设置SameSite属性 <ul><li>跨域请求Cookie不随着发送</li></ul></li><li>Origin Header、Referer Header <ul><li>同源检测，确保请求来自预期的来源</li></ul></li><li>CSRF Token <ul><li>服务器发送Token至浏览器（通过cookie或接口）</li><li>每次发起请求获取该Token，放置到query、body或者header中发送给服务端</li><li>服务器验证Token是否有效</li><li>更新token</li></ul></li><li>校验码</li></ul><p>refs:</p><ul><li><a href="https://www.eggjs.org/zh-CN/core/security#%E5%AE%89%E5%85%A8%E5%A8%81%E8%83%81-csrf-%E7%9A%84%E9%98%B2%E8%8C%83" target="_blank" rel="noreferrer">https://www.eggjs.org/zh-CN/core/security#安全威胁-csrf-的防范</a></li><li><a href="https://tech.meituan.com/2018/10/11/fe-security-csrf.html" target="_blank" rel="noreferrer">https://tech.meituan.com/2018/10/11/fe-security-csrf.html</a></li><li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html#synchronizer-token-pattern" target="_blank" rel="noreferrer">https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html#synchronizer-token-pattern</a></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("安全/csrf.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const csrf = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  csrf as default
};
