import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"Cookie、Session.md","filePath":"Cookie、Session.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "Cookie、Session.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="cookie" tabindex="-1">Cookie <a class="header-anchor" href="#cookie" aria-label="Permalink to &quot;Cookie&quot;">​</a></h5><ul><li>客户端保存用户信息的一种机制，用来记录用户的一些信息</li><li>可能被复制、篡改，相对不安全</li><li>会随着http交互传接，影响性能，所以Cookie可存储的数据不能过大，最大为4kb</li><li>一般情况下存储的是纯文本，对象需要序列化之后才可以存储，解析需要反序列化</li><li>二级域名之间的 Cookie 共享 <ul><li>将domain（域）设置成<strong>共同的顶级域名</strong></li></ul></li></ul><h5 id="session" tabindex="-1">Session <a class="header-anchor" href="#session" aria-label="Permalink to &quot;Session&quot;">​</a></h5><ul><li>用户访问特定页面或资源 <ul><li>服务器检查请求是否包含Session ID <ul><li>如果没有Session ID，服务器将创建一个新的Session ID，并向客户端发送一个名为&quot;Set-Cookie&quot;的HTTP响应头，其中包含Session ID值</li><li>如果客户端禁止使用Cookie，可以通过url（sid=xxx）的方式使用</li></ul></li></ul></li><li>服务端Session ID <ul><li>使用redis、memcached进行缓存，似的多服务器可验证</li><li>数据相对更安全</li><li>可以使用来跟踪每个客户的购物车和订单等</li></ul></li></ul><p>ref: <a href="https://zhuanlan.zhihu.com/p/158186278" target="_blank" rel="noreferrer">https://zhuanlan.zhihu.com/p/158186278</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("Cookie、Session.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Cookie_Session = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  Cookie_Session as default
};
