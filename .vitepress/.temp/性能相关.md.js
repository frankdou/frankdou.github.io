import { ssrRenderAttrs, ssrRenderAttr } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/network/chrome-network.png";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"性能相关.md","filePath":"性能相关.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "性能相关.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h5 id="服务器" tabindex="-1">服务器 <a class="header-anchor" href="#服务器" aria-label="Permalink to &quot;服务器&quot;">​</a></h5><ul><li>吞吐量 Queries per second <ul><li>最基本的性能指标，每秒请求数</li></ul></li><li>并发数 concurrency <ul><li>负载能力，能够同时支持的客户端数量</li></ul></li><li>响应时间 time per request <ul><li>处理能力，时间越短越好</li></ul></li><li>CPU、内存、硬盘、网卡、etc <ul><li>使用率</li></ul></li></ul><h5 id="服务器性能测试工具" tabindex="-1">服务器性能测试工具 <a class="header-anchor" href="#服务器性能测试工具" aria-label="Permalink to &quot;服务器性能测试工具&quot;">​</a></h5><ul><li>ab</li><li>linux自带工具 <ul><li>top <ul><li>查看CPU、内存占用情况</li></ul></li><li>netstat</li></ul></li></ul><h5 id="客户端" tabindex="-1">客户端 <a class="header-anchor" href="#客户端" aria-label="Permalink to &quot;客户端&quot;">​</a></h5><ul><li>降低延迟 <ul><li>地理因素</li><li>带宽 <ul><li>不同运营商、不同类型的网络（内部、4g、etc）</li></ul></li><li>DNS查询</li><li>TCP握手</li></ul></li></ul><p><img${ssrRenderAttr("src", _imports_0)} alt="1"></p><ul><li>Queued、Queueing <ul><li>浏览器对域名最大并发限制，导致的排队等待时间</li></ul></li><li>Stalled <ul><li>浏览器分配、调度时间</li></ul></li><li>Initial connection、SSL <ul><li>建立连接时间</li></ul></li><li>Request sent <ul><li>向服务器发送数据耗时</li></ul></li><li>Waiting (TTFB) <ul><li>服务器首字节响应时间 <ul><li>服务器处理时间 + 网络传输时间</li></ul></li></ul></li><li>Content Download <ul><li>接受数据时间</li></ul></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("性能相关.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ____ = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ____ as default
};
