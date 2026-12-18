import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"浏览器缓存.md","filePath":"浏览器缓存.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "浏览器缓存.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><blockquote><p>缓存优化是性能优化中一种简单高效的优化方式，它可以显著减少网络传输所带来的损耗</p></blockquote><ul><li>直接使用缓存而不发起请求</li><li>发起请求，经检查未发生变化，不用将数据再回传，减少响应数据</li></ul><h4 id="缓存方式" tabindex="-1">缓存方式 <a class="header-anchor" href="#缓存方式" aria-label="Permalink to &quot;缓存方式&quot;">​</a></h4><ul><li>Service Worker <ul><li>自由控制缓存逻辑</li><li>未缓存主动获取</li></ul></li><li>Memory Cache <ul><li>内存缓存读取很高效，但缓存持续性很短，会随着进程的释放而释放</li><li>优先存储小文件</li><li>系统内存使用率高的，文件优先存储进硬盘</li></ul></li><li>Disk Cache <ul><li>根据请求header确认缓存逻辑</li><li>覆盖面、容量、时效最大</li></ul></li></ul><h4 id="缓存策略" tabindex="-1">缓存策略 <a class="header-anchor" href="#缓存策略" aria-label="Permalink to &quot;缓存策略&quot;">​</a></h4><h5 id="强制缓存" tabindex="-1">强制缓存 <a class="header-anchor" href="#强制缓存" aria-label="Permalink to &quot;强制缓存&quot;">​</a></h5><p>浏览器不会发送请求，直接从本地缓存中读取文件</p><p>状态码：200</p><h6 id="expires" tabindex="-1">Expires <a class="header-anchor" href="#expires" aria-label="Permalink to &quot;Expires&quot;">​</a></h6><p>http1.0</p><p>设置具体的过期时间</p><h6 id="cache-control" tabindex="-1">Cache-Control <a class="header-anchor" href="#cache-control" aria-label="Permalink to &quot;Cache-Control&quot;">​</a></h6><p>http1.1</p><p>优先级高于expires</p><p>设置有效期xxx秒</p><ul><li>no-store <ul><li>完全忽略本地缓存</li></ul></li><li>no-cache <ul><li>忽略本地缓存时间，但会从服务器重新验证</li></ul></li><li>max-age=<code>&lt;seconds&gt;</code></li></ul><h5 id="协商缓存" tabindex="-1">协商缓存 <a class="header-anchor" href="#协商缓存" aria-label="Permalink to &quot;协商缓存&quot;">​</a></h5><p>缓存过期，发起请求验证资源是否有更新，由服务器决定是否使用缓存</p><p>状态码：</p><ul><li>缓存失效200</li><li>生效304</li></ul><h6 id="etag" tabindex="-1">Etag <a class="header-anchor" href="#etag" aria-label="Permalink to &quot;Etag&quot;">​</a></h6><ul><li>Etag <ul><li>响应头</li><li>文件指纹</li></ul></li><li>If-None-Match <ul><li>请求头</li><li>会将当前Etag发送给服务器，询问该资源Etag是否变动，有变动的话就将新的资源发送回来</li></ul></li><li>时间精度是毫秒</li><li>优先级高于Last-Modifed</li></ul><h6 id="last-modifed" tabindex="-1">Last-Modifed <a class="header-anchor" href="#last-modifed" aria-label="Permalink to &quot;Last-Modifed&quot;">​</a></h6><ul><li>Last-Modifed <ul><li>响应头</li><li>表示文件最后修改日期</li></ul></li><li>If-Modified-Since <ul><li>请求头</li><li>会将Last-Modified的值发送给服务器，询问服务器在该日期后资源是否有更新</li></ul></li><li>时间精度是秒</li><li>弊端 <ul><li>打开文件，即使没有修改，也会造成Last-Modified被修改</li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("浏览器缓存.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _____ as default
};
