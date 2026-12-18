import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"CDN.md","filePath":"CDN.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "CDN.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="_" class="vp-search-anchor ignore-header" tabindex="-1">正文 <a class="header-anchor" href="#_" aria-label="Permalink to &quot;正文&quot;">​</a></h2><blockquote><p>Content Delivery Network，尽可能的在各地分布机房缓存数据，这样即使远隔千里，也可以通过最近的机房迅速加载资源</p></blockquote><p>由于浏览器对于单个域名有并发请求上限，可以考虑使用多个 CDN 域名</p><p>此外静态资源需要注意CDN域名要与主域不同，否则每次请求都会带上主域的Cookie，平白消耗流量</p><h5 id="优点" tabindex="-1">优点 <a class="header-anchor" href="#优点" aria-label="Permalink to &quot;优点&quot;">​</a></h5><ul><li>提速 <ul><li>将数据通过离用户最近、最顺畅的服务节点发送给用户 <ul><li>各级运营商、路由器</li><li>长距离时间成本</li></ul></li></ul></li><li>高可用度 <ul><li>单点故障时，调用临近地区的服务器</li><li>减少主服务器压力</li><li>waf</li></ul></li><li>低成本 <ul><li>CDN服务器在不同区域，减少了互连的流量，降低了带宽成本</li></ul></li></ul><h5 id="逻辑" tabindex="-1">逻辑 <a class="header-anchor" href="#逻辑" aria-label="Permalink to &quot;逻辑&quot;">​</a></h5><ol><li>权威dns，不是具体的ip地址，返回cname（别名记录），指向的是CDN GSLB（全局负载均衡）</li><li>向GSLB发送请求，进入CDN全局负载均衡系统，开始智能调度 <ul><li>根据用户ip，查表确定用户地理位置，找最近的边缘节点</li><li>根据用户运营商网络，找相同运营商的边缘节点</li><li>检查边缘节点的负载情况，找负载较轻的节点</li><li>etc</li></ul></li><li>一级缓存直连源站，二级缓存直连用户 <ul><li>二级缓存没有，通过一级缓存直连源站</li></ul></li></ol><h5 id="命中率-越高越好" tabindex="-1">命中率（越高越好） <a class="header-anchor" href="#命中率-越高越好" aria-label="Permalink to &quot;命中率（越高越好）&quot;">​</a></h5><p>用户访问的资源恰好在缓存系统里，可以返回给用户</p><h5 id="回源率-越低越好" tabindex="-1">回源率（越低越好） <a class="header-anchor" href="#回源率-越低越好" aria-label="Permalink to &quot;回源率（越低越好）&quot;">​</a></h5><p>用户访问CDN集群上静态文件时，文件缓存过期，访问源站机器的行为</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("CDN.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const CDN = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  CDN as default
};
