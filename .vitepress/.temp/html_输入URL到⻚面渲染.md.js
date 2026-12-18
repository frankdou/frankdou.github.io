import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"html/输入URL到⻚面渲染.md","filePath":"html/输入URL到⻚面渲染.md","lastUpdated":1796094005000}');
const _sfc_main = { name: "html/输入URL到⻚面渲染.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><ol><li>当浏览器请求某个URL时，会将请求的结果缓存在本地，下一次访问相同的URL时可以直接使用缓存中的数据，而无需再次请求</li><li>DNS解析 <ul><li>查找本地hosts文件中是否有该网站的映射 <ul><li>有 <ul><li>直接使用hosts文件中的IP地址访问该网站</li></ul></li><li>没有 <ul><li>通过DNS解析获取域名对应的IP地址</li></ul></li></ul></li><li>当Chrome浏览器第一次解析某个域名时，会将结果缓存在本地的DNS缓存中，以便下一次访问相同域名时可以直接使用缓存中的IP地址，加快访问速度</li></ul></li><li>建立TCP连接 <ul><li>浏览器通过TCP连接请求与服务器建立连接</li></ul></li><li>发送HTTP请求 <ul><li>当TCP连接建立后，浏览器会向服务器发送 HTTP 请求</li><li>HTTP请求主要包括请求头和请求体 <ul><li>请求头包含了一些元数据信息，例如浏览器类型、请求方式等</li><li>请求体则包含了实际的请求数据</li></ul></li><li>负载均衡（lb）服务器，分发请求</li></ul></li><li>服务器响应 <ul><li>HTTP 响应主要包括响应头和响应体 <ul><li>响应头包含了一些元数据信息，例如响应状态码、响应数据类型等</li><li>响应体则包含了实际的响应数据</li></ul></li></ul></li><li>浏览器下载、解析HTML、CSS <ul><li>gzip、br需要先解压</li></ul></li><li>浏览器渲染页面</li></ol><p>refs： <a href="https://github.com/alex/what-happens-when" target="_blank" rel="noreferrer">https://github.com/alex/what-happens-when</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("html/输入URL到⻚面渲染.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __URL_____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  __URL_____ as default
};
