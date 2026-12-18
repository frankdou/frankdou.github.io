import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"SSO.md","filePath":"SSO.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "SSO.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="单点登录" tabindex="-1">单点登录 <a class="header-anchor" href="#单点登录" aria-label="Permalink to &quot;单点登录&quot;">​</a></h5><p>在多个应用系统中，只需要登录一次，就可以访问其他相互信任的应用系统</p><ul><li>同一个站点下</li><li>系统在相同的顶级域名下</li><li>各子系统属于不同的顶级域名 <ul><li>登录成功后 <ul><li>发送请求至登录服务 <ul><li>携带Service Ticket</li><li>参数包含目标域名 <ul><li>验证通过 <ul><li>重定向至目标域名的sso域名</li><li>通过url，返回登录凭证信息</li><li>sso站点，获取相关信息保存</li></ul></li></ul></li></ul></li></ul></li></ul></li></ul><h5 id="cas-中央认证服务" tabindex="-1">CAS（中央认证服务） <a class="header-anchor" href="#cas-中央认证服务" aria-label="Permalink to &quot;CAS（中央认证服务）&quot;">​</a></h5><ul><li>访问应用（CAS Client） <ul><li>通过CAS Server验证请求携带的Service Ticket有效性 <ul><li>有效（已登录） <ul><li>返回用户信息</li></ul></li><li>无效（未登录） <ul><li>返回登录页面 <ul><li>登录通过，返回一个Service Ticket</li><li>客户端保存Service Ticket至cookie，后续请求携带该ticket</li></ul></li></ul></li></ul></li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("SSO.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const SSO = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  SSO as default
};
