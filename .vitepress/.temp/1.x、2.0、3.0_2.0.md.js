import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"1.x、2.0、3.0/2.0.md","filePath":"1.x、2.0、3.0/2.0.md","lastUpdated":1796715935000}');
const _sfc_main = { name: "1.x、2.0、3.0/2.0.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h4 id="http-2-0" tabindex="-1">http 2.0 <a class="header-anchor" href="#http-2-0" aria-label="Permalink to &quot;http 2.0&quot;">​</a></h4><ul><li><p>采用二进制格式传输数据，高效、健壮</p></li><li><p>多路复用</p><ul><li>基于二进制分帧层 <ul><li>在共享TCP连接的基础上，同时发送请求和响应</li><li>根据流标识符和首部将他们重新组装起来 <ul><li>无需等待之前的请求返回，避免了http层面的队头阻塞问题</li></ul></li></ul></li></ul></li><li><p>header压缩</p><ul><li>采用HPACK格式进行压缩传输，通讯双方各自缓存一份索引表，相同的消息头只发送索引号，从而提高效率和速度</li></ul></li><li><p>服务端推送</p><ul><li>服务端可以对一个客户端请求发送多个响应</li></ul></li></ul><h4 id="h2c" tabindex="-1">h2c <a class="header-anchor" href="#h2c" aria-label="Permalink to &quot;h2c&quot;">​</a></h4><ul><li>HTTP2 over TCP</li><li>通过明文运行 HTTP2 的协议</li></ul><h4 id="h2" tabindex="-1">h2 <a class="header-anchor" href="#h2" aria-label="Permalink to &quot;h2&quot;">​</a></h4><ul><li>HTTP2 over TLS</li></ul><p>refs:</p><p><a href="https://http2.akamai.com/demo" target="_blank" rel="noreferrer">https://http2.akamai.com/demo</a></p><p><a href="https://help.aliyun.com/document_detail/59894.html" target="_blank" rel="noreferrer">https://help.aliyun.com/document_detail/59894.html</a></p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("1.x、2.0、3.0/2.0.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _2_0 = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _2_0 as default
};
